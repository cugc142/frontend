import express from "express";
import cors from "cors";
import helmet from "helmet";
import authRoutes from "@routes/auth.routes";
import usuarioRoutes from "@routes/usuario.routes";
import expedienteRoutes from "@routes/expediente.routes";
import indicioRoutes from "@routes/indicio.routes";
import swaggerUi from "swagger-ui-express";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/usuarios", usuarioRoutes);
app.use("/expedientes", expedienteRoutes);
app.use("/", indicioRoutes);

const openapi = {
  openapi: "3.0.0",
  info: { title: "API Expedientes", version: "1.0.0" },
  servers: [{ url: "http://localhost:" + (process.env.PORT || 4000) }]
};
app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.use((_req, res) => res.status(404).json({ message: "Ruta no encontrada" }));

app.use((err: any, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("Error", err);
  res.status(500).json({ message: "Error interno" });
});

export default app;
