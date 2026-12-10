import argon2 from "argon2";
import { Prisma } from "../../prisma/generated/client";
import { prisma } from "../../prisma/lib/prisma";
import type { RegisterInput } from "../schemas/auth.schema";
import type { Request, Response } from "express";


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