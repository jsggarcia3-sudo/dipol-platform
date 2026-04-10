import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, requireRole } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

// GET /api/grades — Get grades (own for agents, all for admin)
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user) return NextResponse.json({ error: "No autorizado." }, { status: 401 });

    const isAdmin = requireRole(user, Role.ADMIN, Role.INSTRUCTOR);

    if (isAdmin) {
      // Admin: get all grades with user and module info
      const grades = await prisma.grade.findMany({
        include: {
          user: { select: { fullName: true, username: true, unit: true, rank: true } },
          module: { select: { code: true, title: true } },
        },
        orderBy: { completedAt: "desc" },
      });

      // Analytics
      const totalEvals = grades.length;
      const avgScore = grades.reduce((s, g) => s + Number(g.score), 0) / (totalEvals || 1);
      const passed = grades.filter((g) => Number(g.score) >= 70).length;
      const uniqueAgents = new Set(grades.map((g) => g.userId)).size;
      const suspicious = grades.filter((g) => g.tabSwitches > 0);

      // Per-module stats
      const modules = await prisma.module.findMany({ where: { isActive: true }, orderBy: { sortOrder: "asc" } });
      const moduleStats = modules.map((mod) => {
        const modGrades = grades.filter((g) => g.moduleId === mod.id);
        const avg = modGrades.length
          ? modGrades.reduce((s, g) => s + Number(g.score), 0) / modGrades.length
          : 0;
        const avgTime = modGrades.length
          ? modGrades.reduce((s, g) => s + (g.timeSpent || 0), 0) / modGrades.length
          : 0;
        return { code: mod.code, title: mod.title, avg: Math.round(avg), avgTime: Math.round(avgTime), count: modGrades.length };
      });

      // Per-agent summary
      const agentMap = new Map<string, { name: string; unit: string | null; grades: Record<string, number> }>();
      for (const g of grades) {
        if (!agentMap.has(g.userId)) {
          agentMap.set(g.userId, { name: g.user.fullName, unit: g.user.unit, grades: {} });
        }
        const agent = agentMap.get(g.userId)!;
        // Keep best score per module
        const modCode = g.module.code;
        if (!agent.grades[modCode] || Number(g.score) > agent.grades[modCode]) {
          agent.grades[modCode] = Number(g.score);
        }
      }

      return NextResponse.json({
        summary: { totalEvals, avgScore: Math.round(avgScore), passRate: Math.round((passed / totalEvals) * 100), uniqueAgents, suspiciousCount: suspicious.length },
        moduleStats,
        agents: Array.from(agentMap.values()),
        lowPerformers: grades.filter((g) => Number(g.score) < 70).map((g) => ({
          name: g.user.fullName, module: g.module.code, score: Number(g.score), time: g.timeSpent, tabSwitches: g.tabSwitches,
        })),
        suspicious: suspicious.map((g) => ({
          name: g.user.fullName, module: g.module.code, score: Number(g.score), tabSwitches: g.tabSwitches,
        })),
      });
    } else {
      // Agent: own grades only
      const grades = await prisma.grade.findMany({
        where: { userId: user.userId },
        include: { module: { select: { code: true, title: true, minScore: true } } },
        orderBy: { completedAt: "desc" },
      });

      const bestPerModule: Record<string, any> = {};
      for (const g of grades) {
        const code = g.module.code;
        if (!bestPerModule[code] || Number(g.score) > Number(bestPerModule[code].score)) {
          bestPerModule[code] = {
            code, title: g.module.title, score: Number(g.score),
            timeSpent: g.timeSpent, tabSwitches: g.tabSwitches,
            passed: Number(g.score) >= g.module.minScore,
            date: g.completedAt, attempt: g.attempt,
          };
        }
      }

      const scores = Object.values(bestPerModule).map((g: any) => g.score);
      const avg = scores.length ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length : 0;

      return NextResponse.json({
        grades: Object.values(bestPerModule),
        summary: {
          avg: Math.round(avg),
          completed: scores.length,
          passed: scores.filter((s: number) => s >= 70).length,
          pending: 7 - scores.length,
        },
      });
    }
  } catch (error) {
    console.error("Grades error:", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
