export type LoginResponse = { token: string; user: { id: number; nombre: string; correo: string; rol: "tecnico" | "coordinador" } };
