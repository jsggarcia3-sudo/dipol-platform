import { NextRequest, NextResponse } from "next/server";
import { loginUser, verifyRefreshToken, signAccessToken } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { z } from "zod";

const loginSchema = z.object({
  username: z.string().min(1).max(50),
  password: z.string().min(1).max(100),
});

// POST /api/auth — Login
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
    const result = await loginUser(parsed.data.username, parsed.data.password, ip);

    if ("error" in result) {
      return NextResponse.json({ error: result.error }, { status: result.code });
    }

    const response = NextResponse.json({
      user: result.user,
      accessToken: result.accessToken,
    });

    // Set refresh token as httpOnly cookie
    response.cookies.set("refreshToken", result.refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60, // 7 days
      path: "/",
    });

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}

// PUT /api/auth — Refresh token
export async function PUT(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get("refreshToken")?.value;
    if (!refreshToken) {
      return NextResponse.json({ error: "No refresh token." }, { status: 401 });
    }

    const payload = verifyRefreshToken(refreshToken);
    if (!payload) {
      return NextResponse.json({ error: "Token inválido." }, { status: 401 });
    }

    // Verify session exists
    const session = await prisma.session.findUnique({ where: { refreshToken } });
    if (!session) {
      return NextResponse.json({ error: "Sesión no encontrada." }, { status: 401 });
    }

    const newAccessToken = signAccessToken({
      userId: payload.userId,
      username: payload.username,
      role: payload.role,
      fullName: payload.fullName,
    });

    // Update session
    await prisma.session.update({
      where: { id: session.id },
      data: { token: newAccessToken, expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000) },
    });

    return NextResponse.json({ accessToken: newAccessToken });
  } catch {
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}

// DELETE /api/auth — Logout
export async function DELETE(request: NextRequest) {
  try {
    const refreshToken = request.cookies.get("refreshToken")?.value;
    if (refreshToken) {
      await prisma.session.deleteMany({ where: { refreshToken } });
    }

    const response = NextResponse.json({ ok: true });
    response.cookies.delete("refreshToken");
    return response;
  } catch {
    return NextResponse.json({ error: "Error interno." }, { status: 500 });
  }
}
