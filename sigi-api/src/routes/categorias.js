// Rutas para categorías de productos
const express = require("express");
const router  = express.Router();
const db      = require("../database");

// GET /api/categorias → lista todas las categorías
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM categorias ORDER BY nombre");
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al obtener categorías", error: err.message });
  }
});

module.exports = router;