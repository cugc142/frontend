import { Request, Response } from "express";
import { poolPromise, sql } from "@db/mssql";

export async function listarPorExpediente(req: Request, res: Response) {
  const expedienteId = parseInt(String(req.params.id), 10);
  if (Number.isNaN(expedienteId)) return res.status(400).json({ message: "id inválido" });
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("expediente_id", sql.Int, expedienteId)
      .query(`
        SELECT id, descripcion, peso, color, tamano, expediente_id, activo, creado_en
        FROM indicios
        WHERE expediente_id = @expediente_id
        ORDER BY creado_en DESC
      `);
    res.json(r.recordset);
  } catch (e) {
    console.error("listar indicios", e);
    res.status(500).json({ message: "Error al listar indicios" });
  }
}

export async function crear(req: Request, res: Response) {
  const expedienteId = parseInt(String(req.params.id), 10);
  if (Number.isNaN(expedienteId)) return res.status(400).json({ message: "id inválido" });
  const { descripcion, peso = 0, color = "", tamano = "" } = req.body as any;
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("expediente_id", sql.Int, expedienteId)
      .input("descripcion", sql.NVarChar(300), descripcion)
      .input("peso", sql.Decimal(10, 2), Number(peso || 0))
      .input("color", sql.NVarChar(50), color || "")
      .input("tamano", sql.NVarChar(50), tamano || "")
      .query(`
        INSERT INTO indicios (descripcion, peso, color, tamano, expediente_id)
        OUTPUT INSERTED.id, INSERTED.descripcion, INSERTED.peso, INSERTED.color, INSERTED.tamano, INSERTED.expediente_id, INSERTED.activo, INSERTED.creado_en
        VALUES (@descripcion, @peso, @color, @tamano, @expediente_id)
      `);
    res.status(201).json(r.recordset[0]);
  } catch (e) {
    console.error("crear indicio", e);
    res.status(500).json({ message: "Error al crear indicio" });
  }
}

export async function actualizar(req: Request, res: Response) {
  const id = parseInt(String(req.params.id), 10);
  const { descripcion, peso, color, tamano } = req.body as any;
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("id", sql.Int, id)
      .input("descripcion", sql.NVarChar(300), descripcion ?? null)
      .input("peso", sql.Decimal(10, 2), peso !== undefined ? Number(peso) : null)
      .input("color", sql.NVarChar(50), color ?? null)
      .input("tamano", sql.NVarChar(50), tamano ?? null)
      .query(`
        UPDATE indicios
        SET descripcion = COALESCE(@descripcion, descripcion),
            peso = COALESCE(@peso, peso),
            color = COALESCE(@color, color),
            tamano = COALESCE(@tamano, tamano)
        WHERE id = @id;
        SELECT id, descripcion, peso, color, tamano, expediente_id, activo, creado_en FROM indicios WHERE id = @id;
      `);
    if (!r.recordset[0]) return res.status(404).json({ message: "No encontrado" });
    res.json(r.recordset[0]);
  } catch (e) {
    console.error("actualizar indicio", e);
    res.status(500).json({ message: "Error al actualizar indicio" });
  }
}

export async function toggleActivo(req: Request, res: Response) {
  const id = parseInt(String(req.params.id), 10);
  const { activo } = req.body as { activo: boolean };
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("id", sql.Int, id)
      .input("activo", sql.Bit, activo ? 1 : 0)
      .query(`
        UPDATE indicios SET activo = @activo WHERE id = @id;
        SELECT id, descripcion, peso, color, tamano, expediente_id, activo, creado_en FROM indicios WHERE id = @id;
      `);
    if (!r.recordset[0]) return res.status(404).json({ message: "No encontrado" });
    res.json(r.recordset[0]);
  } catch (e) {
    console.error("toggle activo indicio", e);
    res.status(500).json({ message: "Error al activar/desactivar indicio" });
  }
}
