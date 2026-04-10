import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";
import prisma from "@/lib/prisma";

// GET /api/modules — List all active modules with user progress
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const modules = await prisma.module.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
      include: {
        _count: { select: { questions: { where: { isActive: true } } } },
      },
    });

    // Get user's best grade per module
    const grades = await prisma.grade.findMany({
      where: { userId: user.userId },
      orderBy: { score: "desc" },
      distinct: ["moduleId"],
    });

    const gradeMap = new Map(grades.map((g) => [g.moduleId, g]));

    const result = modules.map((mod) => {
      const grade = gradeMap.get(mod.id);
      return {
        id: mod.id,
        code: mod.code,
        title: mod.title,
        description: mod.description,
        sortOrder: mod.sortOrder,
        timeLimit: mod.timeLimit,
        minScore: mod.minScore,
        questionCount: mod._count.questions,
        grade: grade
          ? {
              score: Number(grade.score),
              attempt: grade.attempt,
              timeSpent: grade.timeSpent,
              tabSwitches: grade.tabSwitches,
              passed: Number(grade.score) >= mod.minScore,
              completedAt: grade.completedAt,
            }
          : null,
      };
    });

    // Check attempt count per module
    const attemptCounts = await prisma.grade.groupBy({
      by: ["moduleId"],
      where: { userId: user.userId },
      _count: true,
    });
    const attemptMap = new Map(attemptCounts.map((a) => [a.moduleId, a._count]));

    return NextResponse.json(
      result.map((m) => ({
        ...m,
        attemptsUsed: attemptMap.get(m.id) || 0,
        maxAttempts: 2,
        canRetake: (attemptMap.get(m.id) || 0) < 2,
      }))
    );
  } catch (error) {
    console.error("Modules error:", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
