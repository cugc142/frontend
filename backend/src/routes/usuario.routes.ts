import { Router } from "express";
import { crearUsuario } from "@controllers/usuario.controller";
import { validate } from "@middlewares/validate";
import { usuarioSchema } from "@validation/schemas";

const router = Router();
router.post("/", validate(usuarioSchema), crearUsuario);
export default router;
