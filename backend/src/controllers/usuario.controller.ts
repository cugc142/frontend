import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { poolPromise, sql } from "@db/mssql";

export async function crearUsuario(req: Request, res: Response) {
  const { nombre, correo, password, rol } = req.body as { nombre: string; correo: string; password: string; rol: "tecnico" | "coordinador" };
  try {
    const hash = await bcrypt.hash(password, 10);
    const pool = await poolPromise;
    const q = await pool.request()
      .input("nombre", sql.NVarChar(100), nombre)
      .input("correo", sql.NVarChar(150), correo)
      .input("password_hash", sql.NVarChar(200), hash)
      .input("rol", sql.NVarChar(20), rol)
      .query(`
        INSERT INTO usuarios (nombre, correo, password_hash, rol)
        OUTPUT INSERTED.id, INSERTED.nombre, INSERTED.correo, INSERTED.rol, INSERTED.activo, INSERTED.creado_en
        VALUES (@nombre, @correo, @password_hash, @rol)
      `);
    res.status(201).json(q.recordset[0]);
  } catch (e: any) {
    const msg = String(e.message || "");
    if (msg.includes("UNIQUE KEY") || msg.toLowerCase().includes("duplicate")) {
      return res.status(409).json({ message: "El correo ya está registrado" });
    }
    console.error("crearUsuario", e);
    res.status(500).json({ message: "Error al crear usuario" });
  }
}
