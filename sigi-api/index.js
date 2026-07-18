// Servidor principal de la API SIGI
// Corre en el puerto 3001 por defecto

const express = require("express");
const cors    = require("cors");
require("dotenv").config();

const usuariosRoutes = require("./src/routes/usuarios");

const app  = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors({ origin: "http://localhost:5173" })); // permite peticiones desde React
app.use(express.json());                            // parsea el body como JSON

// Rutas de la API
app.use("/api/usuarios", usuariosRoutes);

// Ruta de prueba para verificar que el servidor está activo
app.get("/", (req, res) => {
  res.json({ ok: true, message: "API SIGI funcionando correctamente 🚀" });
});

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor corriendo en http://localhost:${PORT}`);
});