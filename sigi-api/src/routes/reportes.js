// Rutas para el módulo de reportes
const express = require("express");
const router  = express.Router();
const db      = require("../database");

// GET /api/reportes → lista el historial de reportes
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM reportes ORDER BY fecha DESC");
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al obtener reportes", error: err.message });
  }
});

// POST /api/reportes → guarda un reporte generado
router.post("/", async (req, res) => {
  const { tipo, filtros, usuario } = req.body;
  try {
    await db.query(
      "INSERT INTO reportes (tipo, filtros, usuario) VALUES (?,?,?)",
      [tipo, JSON.stringify(filtros), usuario]
    );
    res.status(201).json({ ok: true, message: "Reporte guardado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al guardar reporte", error: err.message });
  }
});

module.exports = router;