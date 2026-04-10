import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import prisma from "./prisma";
import { Role } from "@prisma/client";

const JWT_SECRET = process.env.JWT_SECRET || "CHANGE_ME_IN_PRODUCTION_64_chars_min";
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || "CHANGE_ME_REFRESH_64_chars_min";
const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || "12");

export interface TokenPayload {
  userId: string;
  username: string;
  role: Role;
  fullName: string;
}

// ═══ PASSWORD ═══

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_ROUNDS);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

// ═══ JWT ═══

export function signAccessToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "8h" });
}

export function signRefreshToken(payload: TokenPayload): string {
  return jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: "7d" });
}

export function verifyAccessToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

export function verifyRefreshToken(token: string): TokenPayload | null {
  try {
    return jwt.verify(token, JWT_REFRESH_SECRET) as TokenPayload;
  } catch {
    return null;
  }
}

// ═══ LOGIN ═══

export async function loginUser(username: string, password: string, ip?: string) {
  // Rate limiting check
  const recentAttempts = await prisma.loginAttempt.count({
    where: {
      username,
      createdAt: { gte: new Date(Date.now() - 15 * 60 * 1000) }, // last 15 min
      success: false,
    },
  });

  if (recentAttempts >= 5) {
    return { error: "Cuenta bloqueada temporalmente. Intente en 15 minutos.", code: 429 };
  }

  const user = await prisma.user.findUnique({ where: { username } });

  if (!user || !user.isActive) {
    await prisma.loginAttempt.create({ data: { username, ipAddress: ip || "", success: false } });
    return { error: "Credenciales inválidas.", code: 401 };
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    await prisma.loginAttempt.create({ data: { username, ipAddress: ip || "", success: false } });
    return { error: "Credenciales inválidas.", code: 401 };
  }

  // Success
  await prisma.loginAttempt.create({ data: { username, ipAddress: ip || "", success: true } });
  await prisma.user.update({ where: { id: user.id }, data: { lastLogin: new Date() } });

  const payload: TokenPayload = {
    userId: user.id,
    username: user.username,
    role: user.role,
    fullName: user.fullName,
  };

  const accessToken = signAccessToken(payload);
  const refreshToken = signRefreshToken(payload);

  // Store session
  await prisma.session.create({
    data: {
      userId: user.id,
      token: accessToken,
      refreshToken,
      expiresAt: new Date(Date.now() + 8 * 60 * 60 * 1000),
      ipAddress: ip,
    },
  });

  // Audit log
  await prisma.auditLog.create({
    data: { userId: user.id, action: "login", ipAddress: ip, details: { role: user.role } },
  });

  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      fullName: user.fullName,
      username: user.username,
      role: user.role,
      unit: user.unit,
      rank: user.rank,
    },
  };
}

// ═══ GET CURRENT USER FROM REQUEST ═══

export async function getCurrentUser(request: Request): Promise<TokenPayload | null> {
  const authHeader = request.headers.get("authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice(7);
  return verifyAccessToken(token);
}

// ═══ RBAC GUARD ═══

export function requireRole(user: TokenPayload | null, ...roles: Role[]): boolean {
  if (!user) return false;
  return roles.includes(user.role);
}
