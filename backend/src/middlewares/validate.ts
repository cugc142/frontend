import { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validate =
  (schema: ZodSchema, where: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction) => {
    const parsed = schema.safeParse((req as any)[where]);
    if (!parsed.success) {
      return res.status(400).json({ message: "Validación fallida", errors: parsed.error.issues });
    }
    (req as any)[where] = parsed.data;
    next();
  };
