import "express";

declare global {
  namespace Express {
    interface UserPayload {
      id: number;
      nombre: string;
      correo: string;
      rol: "tecnico" | "coordinador";
    }
    interface Request {
      user?: UserPayload;
    }
  }
}
