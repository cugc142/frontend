import { Request, Response } from "express";
import { poolPromise, sql } from "@db/mssql";

export async function listar(req: Request, res: Response) {
  const page = parseInt(String(req.query.pagina || "1"), 10) || 1;
  const pageSize = parseInt(String(req.query.pageSize || "10"), 10) || 10;
  const q = (req.query.q as string | undefined) || "";
  const estado = (req.query.estado as string | undefined) || "";

  try {
    const pool = await poolPromise;
    const reqs = pool.request()
      .input("q", sql.NVarChar(100), q ? `%${q}%` : null)
      .input("estado", sql.NVarChar(20), estado || null)
      .input("offset", sql.Int, (page - 1) * pageSize)
      .input("limit", sql.Int, pageSize);

    const data = await reqs.query(`
      WITH Filtered AS (
        SELECT e.id, e.codigo, e.descripcion, e.estado, e.activo, e.creado_en, u.nombre as tecnico
        FROM expedientes e
        INNER JOIN usuarios u ON u.id = e.tecnico_id
        WHERE (e.activo = 1)
          AND (@estado IS NULL OR e.estado = @estado)
          AND (@q IS NULL OR e.codigo LIKE @q OR e.descripcion LIKE @q)
      )
      SELECT * FROM Filtered
      ORDER BY creado_en DESC
      OFFSET @offset ROWS
      FETCH NEXT @limit ROWS ONLY;

      SELECT COUNT(*) as total FROM expedientes e
      WHERE (e.activo = 1)
        AND (@estado IS NULL OR e.estado = @estado)
        AND (@q IS NULL OR e.codigo LIKE @q OR e.descripcion LIKE @q);
    `);

    const rows = data.recordsets[0] || [];
    const total = (data.recordsets[1] || [])[0]?.total || 0;
    res.json({ data: rows, page, pageSize, total });
  } catch (e) {
    console.error("listar expedientes", e);
    res.status(500).json({ message: "Error al listar expedientes" });
  }
}

export async function obtener(req: Request, res: Response) {
  const id = parseInt(String(req.params.id), 10);
  if (Number.isNaN(id)) return res.status(400).json({ message: "id inválido" });
  try {
    const pool = await poolPromise;
    const r = await pool.request().input("id", sql.Int, id).query(`
      SELECT e.id, e.codigo, e.descripcion, e.estado, e.estado_justificacion, e.estado_fecha, e.activo, e.creado_en,
             u.id as tecnico_id, u.nombre as tecnico
      FROM expedientes e
      INNER JOIN usuarios u ON u.id = e.tecnico_id
      WHERE e.id = @id
    `);
    const row = r.recordset[0];
    if (!row) return res.status(404).json({ message: "No encontrado" });
    res.json(row);
  } catch (e) {
    console.error("obtener expediente", e);
    res.status(500).json({ message: "Error al obtener expediente" });
  }
}

export async function crear(req: Request, res: Response) {
  const { codigo, descripcion } = req.body as { codigo: string; descripcion: string };
  const tecnicoId = req.user!.id;
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("codigo", sql.NVarChar(50), codigo)
      .input("descripcion", sql.NVarChar(500), descripcion)
      .input("tecnico_id", sql.Int, tecnicoId)
      .query(`
        INSERT INTO expedientes (codigo, descripcion, tecnico_id)
        OUTPUT INSERTED.id, INSERTED.codigo, INSERTED.descripcion, INSERTED.estado, INSERTED.activo, INSERTED.creado_en
        VALUES (@codigo, @descripcion, @tecnico_id)
      `);
    res.status(201).json(r.recordset[0]);
  } catch (e: any) {
    const msg = String(e.message || "");
    if (msg.includes("UNIQUE KEY")) {
      return res.status(409).json({ message: "El código ya existe" });
    }
    console.error("crear expediente", e);
    res.status(500).json({ message: "Error al crear expediente" });
  }
}

export async function actualizar(req: Request, res: Response) {
  const id = parseInt(String(req.params.id), 10);
  if (Number.isNaN(id)) return res.status(400).json({ message: "id inválido" });
  const { codigo, descripcion } = req.body as Partial<{ codigo: string; descripcion: string }>;

  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("id", sql.Int, id)
      .input("codigo", sql.NVarChar(50), codigo ?? null)
      .input("descripcion", sql.NVarChar(500), descripcion ?? null)
      .query(`
        UPDATE expedientes
        SET codigo = COALESCE(@codigo, codigo),
            descripcion = COALESCE(@descripcion, descripcion)
        WHERE id = @id;
        SELECT id, codigo, descripcion, estado, activo, creado_en FROM expedientes WHERE id = @id;
      `);
    if (!r.recordset[0]) return res.status(404).json({ message: "No encontrado" });
    res.json(r.recordset[0]);
  } catch (e: any) {
    const msg = String(e.message || "");
    if (msg.includes("UNIQUE KEY")) return res.status(409).json({ message: "El código ya existe" });
    console.error("actualizar expediente", e);
    res.status(500).json({ message: "Error al actualizar expediente" });
  }
}

export async function cambiarEstado(req: Request, res: Response) {
  const id = parseInt(String(req.params.id), 10);
  const { estado, justificacion } = req.body as { estado: "aprobado" | "rechazado"; justificacion: string };
  try {
    const pool = await poolPromise;
    const r = await pool.request()
      .input("id", sql.Int, id)
      .input("estado", sql.NVarChar(20), estado)
      .input("just", sql.NVarChar(300), justificacion)
      .query(`
        UPDATE expedientes
        SET estado = @estado,
            estado_justificacion = @just,
            estado_fecha = SYSUTCDATETIME()
        WHERE id = @id;
        SELECT id, codigo, descripcion, estado, estado_justificacion, estado_fecha, activo, creado_en
        FROM expedientes WHERE id = @id;
      `);
    if (!r.recordset[0]) return res.status(404).json({ message: "No encontrado" });
    res.json(r.recordset[0]);
  } catch (e) {
    console.error("cambiar estado", e);
    res.status(500).json({ message: "Error al cambiar estado" });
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
        UPDATE expedientes SET activo = @activo WHERE id = @id;
        SELECT id, codigo, descripcion, estado, activo, creado_en FROM expedientes WHERE id = @id;
      `);
    if (!r.recordset[0]) return res.status(404).json({ message: "No encontrado" });
    res.json(r.recordset[0]);
  } catch (e) {
    console.error("toggle activo", e);
    res.status(500).json({ message: "Error al activar/desactivar" });
  }
}
