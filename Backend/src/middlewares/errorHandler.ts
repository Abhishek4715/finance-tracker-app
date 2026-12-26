import type { Request, Response, NextFunction } from "express";
import { AppError } from "../errors";

// Express 5 forwards errors thrown in async handlers here.
// It must take 4 parameters, or Express won't treat it as an error handler.
export function errorHandler(err: unknown, req: Request, res: Response, next: NextFunction) {
    if (err instanceof AppError) {
        return res.status(err.status).json({ error: err.message });
    }

    console.error(err);
    res.status(500).json({ error: "Internal server error" });
}
