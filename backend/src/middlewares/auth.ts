import { Request, Response, NextFunction } from "express";
import { verifyToken } from "@auth/jwt";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ message: "Token requerido" });
  try {
    const decoded = verifyToken(auth.slice(7)) as Express.UserPayload;
    req.user = decoded;
    return next();
  } catch {
    return res.status(401).json({ message: "Token inválido" });
  }
}

export function requireRole(...roles: Array<"tecnico" | "coordinador">) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ message: "No autenticado" });
    if (!roles.includes(req.user.rol)) return res.status(403).json({ message: "No autorizado" });
    next();
  };
}
