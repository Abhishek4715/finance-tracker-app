import type { Request, Response } from "express";
import { Prisma } from "../../prisma/generated/client";
import { prisma } from "../../prisma/lib/prisma";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import type { RegisterInput } from "../schemas/auth.schema";
import type { LoginInput } from "../schemas/auth.schema";
import { processSchema } from "zod/v4/core";


// Create User Account
// Service
export class ConflictError extends Error {}

export async function registerService({ email, password }: RegisterInput) {
  const passwordHash = await argon2.hash(password);

  try {
    return await prisma.user.create({
      data: { email, passwordHash },
      select: { id: true, email: true, role: true, createdAt: true },
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") {
      throw new ConflictError("Email already registered");
    }
    throw err;
  }
}

// Controller
export async function registerController(req: Request, res: Response) {
  const user = await registerService(req.body);
  res.status(201).json(user);
}


// Login User

export class UnauthorizedError extends Error {}

// Fake Hash used when user doesn't exist
const DUMMY_HASH = await argon2.hash("dummy-password-for-timing");

// Login Service
export async function loginService({ email, password }: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email } });

  const ok = await argon2.verify(user?.passwordHash ?? DUMMY_HASH, password);
  if (!user || !ok) throw new UnauthorizedError("Invalid email or password");

  const token = jwt.sign({ sub: user.id }, process.env.JWT_SECRET!, {
    algorithm: "HS256",
    expiresIn: "15m",
  });

  return { token, user: { id: user.id, email: user.email, role: user.role } };
}

// Login Controller
export async function loginController(req: Request, res: Response) {
  const { token, user } = await loginService(req.body);

  res.cookie("token", token, {
    httpOnly: true,                                  // Blocks JS,stops XSS theft
    secure: process.env.NODE_ENV === "production",   // HTTPS only in production
    sameSite: "lax",                                 // baseline CSRF defense
    maxAge: 15 * 60 * 1000,
  });
  res.status(200).json(user);
}

// Me Controller
export async function meController(req: Request, res: Response) {
  const user = prisma.user.findUnique({
    where: {id: req.user.id},
    select: { id: true, email: true, role: true, createdAt: true}
  });

  if(!user) res.status(401).json({error: "Not authenticated"});
  res.status(200).json(user);
};

// Logout Controller
export async function logoutController(req: Request, res: Response) {
  res.clearCookie("token", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax"
  });
  res.status(204).json({msg: "User Logout"}); 
}