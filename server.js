const express = require("express");
const path = require("path");

const authRoutes = require("./src/routes/auth.routes");
const dashboardRoutes = require("./src/routes/dashboard.routes");
const peticionesRoutes = require("./src/routes/peticiones.routes");
const documentosRoutes = require("./src/routes/documentos.routes");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/peticiones", peticionesRoutes);
app.use("/api/documentos", documentosRoutes);

app.use((req, res) => {
  res.status(404).json({ ok: false, mensaje: "Ruta no encontrada." });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
