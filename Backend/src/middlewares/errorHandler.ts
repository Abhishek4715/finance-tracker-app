import type { Request, Response, NextFunction } from "express";
import { Prisma } from "../../prisma/generated/client";
import { AppError } from "../errors";

// Express 5 forwards errors thrown in async handlers here.
// It must take 4 parameters, or Express won't treat it as an error handler.
export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }

    // Database rule violations from Prisma
    if (err instanceof Prisma.PrismaClientKnownRequestError) {
        switch (err.code) {
            case "P2002": // unique constraint, e.g. duplicate category name
                return res.status(409).json({ error: "Already exists" });
            case "P2003": // foreign key, e.g. deleting a category that has transactions
                return res.status(409).json({ error: "Still in use by other records" });
            case "P2025": // record to update/delete not found
                return res.status(404).json({ error: "Not found" });
        }
    }

    console.error(err);
    res.status(500).json({ error: "Internal server error" });
}
