import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const ACCESS_SECRET = process.env.ACCESS_SECRET!;

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Access token missing" });

  try {
    const payload: any = jwt.verify(token, ACCESS_SECRET);
    req.body.userId = payload.userId;
    next();
  } catch {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};
