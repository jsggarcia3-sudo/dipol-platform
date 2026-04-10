import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser, requireRole, hashPassword } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";
import { z } from "zod";

// GET /api/admin/users — List all users
export async function GET(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || !requireRole(user, Role.ADMIN)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const users = await prisma.user.findMany({
    select: {
      id: true, fullName: true, username: true, email: true,
      role: true, unit: true, rank: true, isActive: true,
      createdAt: true, lastLogin: true,
      _count: { select: { grades: true, certificates: true } },
    },
    orderBy: { fullName: "asc" },
  });

  return NextResponse.json(users);
}

// POST /api/admin/users — Create user
const createSchema = z.object({
  fullName: z.string().min(2).max(120),
  username: z.string().min(3).max(50).regex(/^[a-z0-9._]+$/),
  password: z.string().min(8).max(100),
  email: z.string().email().optional(),
  role: z.enum(["ADMIN", "INSTRUCTOR", "AGENT"]).default("AGENT"),
  unit: z.string().optional(),
  rank: z.string().optional(),
});

export async function POST(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || !requireRole(user, Role.ADMIN)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const body = await request.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Datos inválidos.", details: parsed.error.errors }, { status: 400 });

  const existing = await prisma.user.findUnique({ where: { username: parsed.data.username } });
  if (existing) return NextResponse.json({ error: "Username ya existe." }, { status: 409 });

  const passwordHash = await hashPassword(parsed.data.password);
  const newUser = await prisma.user.create({
      data: {
        fullName: parsed.data.fullName,
        username: parsed.data.username,
        email: parsed.data.email,
        passwordHash,
        role: parsed.data.role as Role,
        unit: parsed.data.unit,
        rank: parsed.data.rank,
      },
    });

  await prisma.auditLog.create({
    data: { userId: user.userId, action: "user_create", details: { newUserId: newUser.id, role: parsed.data.role } },
  });

  return NextResponse.json({ id: newUser.id, username: newUser.username }, { status: 201 });
}

// PUT /api/admin/users — Update user (toggle active, change role, reset password)
const updateSchema = z.object({
  userId: z.string().uuid(),
  isActive: z.boolean().optional(),
  role: z.enum(["ADMIN", "INSTRUCTOR", "AGENT"]).optional(),
  newPassword: z.string().min(8).max(100).optional(),
});

export async function PUT(request: NextRequest) {
  const user = await getCurrentUser(request);
  if (!user || !requireRole(user, Role.ADMIN)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const body = await request.json();
  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });

  const updateData: any = {};
  if (parsed.data.isActive !== undefined) updateData.isActive = parsed.data.isActive;
  if (parsed.data.role) updateData.role = parsed.data.role;
  if (parsed.data.newPassword) updateData.passwordHash = await hashPassword(parsed.data.newPassword);

  await prisma.user.update({ where: { id: parsed.data.userId }, data: updateData });

  await prisma.auditLog.create({
    data: {
      userId: user.userId, action: "user_update",
      details: { targetUserId: parsed.data.userId, changes: Object.keys(updateData) },
    },
  });

  return NextResponse.json({ ok: true });
}
