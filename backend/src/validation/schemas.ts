import { z } from "zod";

export const loginSchema = z.object({
  correo: z.string().email(),
  password: z.string().min(6)
});

export const usuarioSchema = z.object({
  nombre: z.string().min(3),
  correo: z.string().email(),
  password: z.string().min(6),
  rol: z.enum(["tecnico", "coordinador"]).default("tecnico")
});

export const expedienteCreateSchema = z.object({
  codigo: z.string().min(3),
  descripcion: z.string().min(5)
});

export const expedienteUpdateSchema = expedienteCreateSchema.partial();

export const estadoSchema = z.object({
  estado: z.enum(["aprobado", "rechazado"]),
  justificacion: z.string().min(5)
});

export const toggleSchema = z.object({
  activo: z.boolean()
});

export const indicioCreateSchema = z.object({
  descripcion: z.string().min(3),
  peso: z.number().nonnegative().default(0),
  color: z.string().optional().default(""),
  tamano: z.string().optional().default("")
});

export const indicioUpdateSchema = indicioCreateSchema.partial();
