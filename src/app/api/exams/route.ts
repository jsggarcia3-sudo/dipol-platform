import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

// POST /api/exams — Start exam: get random questions for a module
export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const { moduleCode } = await request.json();
    const mod = await prisma.module.findUnique({ where: { code: moduleCode } });
    if (!mod) return NextResponse.json({ error: "Módulo no encontrado." }, { status: 404 });

    // Check if already completed (max 2 attempts)
    const existingGrades = await prisma.grade.count({
      where: { userId: user.userId, moduleId: mod.id },
    });
    if (existingGrades >= 2) {
      return NextResponse.json({ error: "Máximo de intentos alcanzado (2)." }, { status: 403 });
    }

    // Get random questions
    const allQuestions = await prisma.question.findMany({
      where: { moduleId: mod.id, isActive: true },
      select: { id: true, text: true, options: true },
    });

    // Shuffle and pick 5
    const shuffled = allQuestions.sort(() => Math.random() - 0.5).slice(0, 5);

    // Shuffle options for each question
    const questions = shuffled.map((q) => {
      const options = q.options as string[];
      const indices = options.map((_, i) => i).sort(() => Math.random() - 0.5);
      return {
        id: q.id,
        text: q.text,
        options: indices.map((i) => options[i]),
        _shuffleMap: indices, // server keeps this to grade later
      };
    });

    // Audit
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: "exam_start",
        details: { moduleCode, questionIds: questions.map((q) => q.id) },
        ipAddress: request.headers.get("x-forwarded-for") || undefined,
      },
    });

    return NextResponse.json({
      moduleId: mod.id,
      moduleCode: mod.code,
      timeLimit: mod.timeLimit,
      attempt: existingGrades + 1,
      questions: questions.map(({ _shuffleMap, ...q }) => q), // don't send shuffle map to client
      _internal: { shuffleMaps: questions.map((q) => ({ id: q.id, map: q._shuffleMap })) },
    });
  } catch (error) {
    console.error("Exam start error:", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}

// PUT /api/exams — Submit exam answers
const submitSchema = z.object({
  moduleId: z.number(),
  answers: z.record(z.string(), z.number()), // { questionId: selectedIndex }
  timeSpent: z.number().min(0).max(7200),
  tabSwitches: z.number().min(0),
  startedAt: z.string(),
});

export async function PUT(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const body = await request.json();
    const parsed = submitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Datos inválidos.", details: parsed.error.errors }, { status: 400 });
    }

    const { moduleId, answers, timeSpent, tabSwitches, startedAt } = parsed.data;
    const ip = request.headers.get("x-forwarded-for") || undefined;

    // Fetch correct answers from DB
    const questionIds = Object.keys(answers).map(Number);
    const questions = await prisma.question.findMany({
      where: { id: { in: questionIds } },
      select: { id: true, correctIdx: true, options: true },
    });

    // Grade
    let correct = 0;
    for (const q of questions) {
      const selectedIdx = answers[String(q.id)];
      if (selectedIdx === q.correctIdx) correct++;
    }
    const score = (correct / questions.length) * 100;

    // Determine attempt number
    const existingAttempts = await prisma.grade.count({
      where: { userId: user.userId, moduleId },
    });

    // Save grade
    const grade = await prisma.grade.create({
      data: {
        userId: user.userId,
        moduleId,
        score,
        attempt: existingAttempts + 1,
        answers: answers,
        timeSpent,
        tabSwitches,
        ipAddress: ip,
        startedAt: new Date(startedAt),
        completedAt: new Date(),
      },
    });

    // Audit
    await prisma.auditLog.create({
      data: {
        userId: user.userId,
        action: "exam_submit",
        details: {
          moduleId,
          score,
          timeSpent,
          tabSwitches,
          attempt: existingAttempts + 1,
          correct,
          total: questions.length,
        },
        ipAddress: ip,
      },
    });

    // Check if all modules completed → auto-generate certificate
    const mod = await prisma.module.findUnique({ where: { id: moduleId } });
    const allModules = await prisma.module.findMany({ where: { isActive: true } });
    const userGrades = await prisma.grade.findMany({
      where: { userId: user.userId },
      orderBy: { completedAt: "desc" },
      distinct: ["moduleId"],
    });

    const allPassed = allModules.every((m) =>
      userGrades.some((g) => g.moduleId === m.id && Number(g.score) >= m.minScore)
    );

    let certificate = null;
    if (allPassed) {
      const avgScore = userGrades.reduce((sum, g) => sum + Number(g.score), 0) / userGrades.length;
      const verificationCode = `DIPOL-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;

      certificate = await prisma.certificate.create({
        data: {
          userId: user.userId,
          avgScore,
          modulesCompleted: allModules.length,
          verificationCode,
        },
      });

      await prisma.auditLog.create({
        data: {
          userId: user.userId,
          action: "certificate_issued",
          details: { verificationCode, avgScore },
        },
      });
    }

    return NextResponse.json({
      grade: {
        id: grade.id,
        score,
        attempt: existingAttempts + 1,
        correct,
        total: questions.length,
        timeSpent,
        tabSwitches,
        passed: score >= (mod?.minScore || 70),
      },
      certificate: certificate
        ? { verificationCode: certificate.verificationCode, avgScore: certificate.avgScore }
        : null,
    });
  } catch (error) {
    console.error("Exam submit error:", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
