import app from "./app";
const PORT = Number(process.env.PORT) || 4000;
app.listen(PORT, () => console.log(`🚀 API lista en http://localhost:${PORT} (docs: /docs)`));
