import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export function auth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.token;
  if (!token) return res.status(401).json({ error: "Not authenticated" });

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET!, {
      algorithms: ["HS256"],          // pin it, never trust the token's own header
    });
    if (typeof payload === "string" || !payload.sub) throw new Error();
    req.user = { id: payload.sub };
    next();
  } catch {
    res.status(401).json({ error: "Not authenticated" });
  }
}