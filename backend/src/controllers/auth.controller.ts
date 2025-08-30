import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { poolPromise, sql } from "@db/mssql";
import { signToken } from "@auth/jwt";

export async function login(req: Request, res: Response) {
  const { correo, password } = req.body as { correo: string; password: string };
  try {
    const pool = await poolPromise;
    const q = await pool.request()
      .input("correo", sql.NVarChar(150), correo)
      .query(`SELECT TOP 1 id, nombre, correo, password_hash, rol, activo FROM usuarios WHERE correo = @correo`);

    const u = q.recordset[0];
    if (!u) return res.status(401).json({ message: "Credenciales inválidas" });
    if (!u.activo) return res.status(403).json({ message: "Usuario inactivo" });

    const ok = await bcrypt.compare(password, u.password_hash);
    if (!ok) return res.status(401).json({ message: "Credenciales inválidas" });

    const token = signToken({ id: u.id, nombre: u.nombre, correo: u.correo, rol: u.rol });
    res.json({ token, user: { id: u.id, nombre: u.nombre, correo: u.correo, rol: u.rol } });
  } catch (e) {
    console.error("login", e);
    res.status(500).json({ message: "Error interno" });
  }
}
