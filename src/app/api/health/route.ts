import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const userCount = await prisma.user.count();
    const gradeCount = await prisma.grade.count();
    return NextResponse.json({
      status: "ok",
      timestamp: new Date().toISOString(),
      database: "connected",
      counts: { users: userCount, grades: gradeCount },
    });
  } catch (error) {
    return NextResponse.json({ status: "error", database: "disconnected", error: String(error) }, { status: 503 });
  }
}
