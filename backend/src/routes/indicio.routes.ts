import { Router } from "express";
import { requireAuth } from "@middlewares/auth";
import { validate } from "@middlewares/validate";
import { indicioCreateSchema, indicioUpdateSchema, toggleSchema } from "@validation/schemas";
import { listarPorExpediente, crear, actualizar, toggleActivo } from "@controllers/indicio.controller";

const router = Router();

router.get("/expedientes/:id/indicios", requireAuth, listarPorExpediente);
router.post("/expedientes/:id/indicios", requireAuth, validate(indicioCreateSchema), crear);
router.put("/indicios/:id", requireAuth, validate(indicioUpdateSchema), actualizar);
router.patch("/indicios/:id/activo", requireAuth, validate(toggleSchema), toggleActivo);

export default router;
