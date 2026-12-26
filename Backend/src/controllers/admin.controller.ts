import type { Request, Response } from "express";
import { prisma } from "../../prisma/lib/prisma";

// ---------- service ----------
export function listUsersService(take = 20, skip = 0) {
  return prisma.user.findMany({
    select: { id: true, email: true, role: true, createdAt: true },
    orderBy: { createdAt: "desc" },
    take: Math.min(take, 100),
    skip,
  });
}

// ---------- controller ----------
export async function listUsersController(req: Request, res: Response) {
  const take = Number(req.query.take) || 20;
  const skip = Number(req.query.skip) || 0;
  res.status(200).json(await listUsersService(take, skip));
}