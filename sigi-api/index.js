// Servidor principal SIGI — registra todas las rutas de la API

const express = require("express");
const cors    = require("cors");
require("dotenv").config();

const usuariosRoutes   = require("./src/routes/usuarios");
const productosRoutes  = require("./src/routes/productos");
const movimientosRoutes = require("./src/routes/movimientos");
const categoriasRoutes = require("./src/routes/categorias");
const reportesRoutes   = require("./src/routes/reportes");

const app  = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

// Registra todas las rutas disponibles
app.use("/api/usuarios",    usuariosRoutes);
app.use("/api/productos",   productosRoutes);
app.use("/api/movimientos", movimientosRoutes);
app.use("/api/categorias",  categoriasRoutes);
app.use("/api/reportes",    reportesRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API SIGI funcionando correctamente 🚀" });
});

app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});