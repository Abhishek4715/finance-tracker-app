import type { Request, Response, NextFunction } from "express";
import type { Role } from "../../prisma/generated/client";
import { prisma } from "../../prisma/lib/prisma";

export function requireRole(...roles: Role[]) {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const user = await prisma.user.findUnique({
                where: { id: req.user.id },
                select: { role: true }
            });
            if (!user || !roles.includes(user.role)) return res.status(403).json({ error: "Forbidden" });
            next();
        } catch (err) {
            next(err);
        }
    };
};