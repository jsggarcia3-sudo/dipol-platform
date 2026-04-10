import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, requireRole } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";
import ExcelJS from "exceljs";

// GET /api/reports?format=xlsx — Generate downloadable report
export async function GET(request: NextRequest) {
  try {
    const user = await getCurrentUser(request);
    if (!user || !requireRole(user, Role.ADMIN, Role.INSTRUCTOR)) {
      return NextResponse.json({ error: "No autorizado." }, { status: 403 });
    }

    const format = request.nextUrl.searchParams.get("format") || "xlsx";

    const grades = await prisma.grade.findMany({
      include: {
        user: { select: { fullName: true, unit: true, rank: true } },
        module: { select: { code: true, title: true } },
      },
      orderBy: { completedAt: "desc" },
    });

    const modules = await prisma.module.findMany({ orderBy: { sortOrder: "asc" } });

    if (format === "xlsx") {
      const workbook = new ExcelJS.Workbook();
      workbook.creator = "DIPOL Platform v3.0";
      workbook.created = new Date();

      // ═══ Sheet 1: Summary by Agent ═══
      const sheet1 = workbook.addWorksheet("Resumen por Agente", {
        properties: { tabColor: { argb: "D4AF37" } },
      });

      sheet1.columns = [
        { header: "Agente", key: "name", width: 25 },
        { header: "Unidad", key: "unit", width: 20 },
        { header: "Grado", key: "rank", width: 15 },
        ...modules.map((m) => ({ header: m.code, key: m.code, width: 10 })),
        { header: "Promedio", key: "avg", width: 12 },
        { header: "Estado", key: "status", width: 15 },
      ];

      // Style header
      sheet1.getRow(1).font = { bold: true, color: { argb: "FFFFFF" } };
      sheet1.getRow(1).fill = { type: "pattern" as const, pattern: "solid" as const, fgColor: { argb: "002B55" } };

      // Build agent map
      const agentMap = new Map<string, any>();
      for (const g of grades) {
        if (!agentMap.has(g.userId)) {
          agentMap.set(g.userId, { name: g.user.fullName, unit: g.user.unit || "", rank: g.user.rank || "", scores: {} });
        }
        const a = agentMap.get(g.userId)!;
        const code = g.module.code;
        if (!a.scores[code] || Number(g.score) > a.scores[code]) a.scores[code] = Number(g.score);
      }

      for (const agent of agentMap.values()) {
        const row: any = { name: agent.name, unit: agent.unit, rank: agent.rank };
        let total = 0, count = 0;
        for (const m of modules) {
          const s = agent.scores[m.code];
          row[m.code] = s !== undefined ? Math.round(s) : "—";
          if (s !== undefined) { total += s; count++; }
        }
        row.avg = count ? Math.round(total / count) : 0;
        row.status = count === modules.length && row.avg >= 70 ? "✅ Aprobado" : "⏳ En curso";
        sheet1.addRow(row);
      }

      // ═══ Sheet 2: Detail by Module ═══
      const sheet2 = workbook.addWorksheet("Detalle por Módulo");
      sheet2.columns = [
        { header: "Módulo", key: "module", width: 12 },
        { header: "Título", key: "title", width: 35 },
        { header: "Evaluados", key: "count", width: 12 },
        { header: "Promedio", key: "avg", width: 12 },
        { header: "Aprobados", key: "passed", width: 12 },
        { header: "Reprobados", key: "failed", width: 12 },
        { header: "Tiempo Prom (s)", key: "avgTime", width: 15 },
      ];
      sheet2.getRow(1).font = { bold: true, color: { argb: "FFFFFF" } };
      sheet2.getRow(1).fill = { type: "pattern" as const, pattern: "solid" as const, fgColor: { argb: "D4AF37" } };

      for (const mod of modules) {
        const modGrades = grades.filter((g) => g.moduleId === mod.id);
        const avg = modGrades.length ? modGrades.reduce((s, g) => s + Number(g.score), 0) / modGrades.length : 0;
        const passed = modGrades.filter((g) => Number(g.score) >= mod.minScore).length;
        const avgTime = modGrades.length ? modGrades.reduce((s, g) => s + (g.timeSpent || 0), 0) / modGrades.length : 0;
        sheet2.addRow({
          module: mod.code, title: mod.title, count: modGrades.length,
          avg: Math.round(avg), passed, failed: modGrades.length - passed, avgTime: Math.round(avgTime),
        });
      }

      // ═══ Sheet 3: Raw Data ═══
      const sheet3 = workbook.addWorksheet("Datos Completos");
      sheet3.columns = [
        { header: "Agente", key: "name", width: 25 },
        { header: "Módulo", key: "module", width: 10 },
        { header: "Nota", key: "score", width: 10 },
        { header: "Intento", key: "attempt", width: 10 },
        { header: "Tiempo (s)", key: "time", width: 12 },
        { header: "Tab Switches", key: "tabs", width: 14 },
        { header: "IP", key: "ip", width: 15 },
        { header: "Fecha", key: "date", width: 20 },
      ];
      sheet3.getRow(1).font = { bold: true };

      for (const g of grades) {
        sheet3.addRow({
          name: g.user.fullName, module: g.module.code, score: Number(g.score),
          attempt: g.attempt, time: g.timeSpent, tabs: g.tabSwitches,
          ip: g.ipAddress, date: g.completedAt.toISOString(),
        });
      }

      // ═══ Sheet 4: Alerts ═══
      const sheet4 = workbook.addWorksheet("⚠️ Alertas");
      sheet4.columns = [
        { header: "Tipo", key: "type", width: 20 },
        { header: "Agente", key: "name", width: 25 },
        { header: "Módulo", key: "module", width: 10 },
        { header: "Nota", key: "score", width: 10 },
        { header: "Detalle", key: "detail", width: 30 },
      ];
      sheet4.getRow(1).font = { bold: true, color: { argb: "FFFFFF" } };
      sheet4.getRow(1).fill = { type: "pattern" as const, pattern: "solid" as const, fgColor: { argb: "C62828" } };

      for (const g of grades) {
        if (Number(g.score) < 70) {
          sheet4.addRow({ type: "Nota baja", name: g.user.fullName, module: g.module.code, score: Number(g.score), detail: `Intento ${g.attempt}` });
        }
        if (g.tabSwitches > 0) {
          sheet4.addRow({ type: "⚠️ Anti-trampa", name: g.user.fullName, module: g.module.code, score: Number(g.score), detail: `${g.tabSwitches} cambios de pestaña` });
        }
      }

      // Audit
      await prisma.auditLog.create({
        data: { userId: user.userId, action: "report_download", details: { format: "xlsx", records: grades.length } },
      });

      // Generate buffer
      const buffer = await workbook.xlsx.writeBuffer();
      return new NextResponse(buffer, {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="DIPOL_Reporte_${new Date().toISOString().slice(0, 10)}.xlsx"`,
        },
      });
    }

    return NextResponse.json({ error: "Formato no soportado. Use ?format=xlsx" }, { status: 400 });
  } catch (error) {
    console.error("Report error:", error);
    return NextResponse.json({ error: "Error generando reporte." }, { status: 500 });
  }
}
