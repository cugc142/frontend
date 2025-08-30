import { Router } from "express";
import { requireAuth, requireRole } from "@middlewares/auth";
import { validate } from "@middlewares/validate";
import { expedienteCreateSchema, expedienteUpdateSchema, estadoSchema, toggleSchema } from "@validation/schemas";
import { listar, obtener, crear, actualizar, cambiarEstado, toggleActivo } from "@controllers/expediente.controller";

const router = Router();

router.get("/", requireAuth, listar);
router.get("/:id", requireAuth, obtener);
router.post("/", requireAuth, validate(expedienteCreateSchema), crear);
router.put("/:id", requireAuth, validate(expedienteUpdateSchema), actualizar);
router.patch("/:id/estado", requireAuth, requireRole("coordinador"), validate(estadoSchema), cambiarEstado);
router.patch("/:id/activo", requireAuth, validate(toggleSchema), toggleActivo);

export default router;
