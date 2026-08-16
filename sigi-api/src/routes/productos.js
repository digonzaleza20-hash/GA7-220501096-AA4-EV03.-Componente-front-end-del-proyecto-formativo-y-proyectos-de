// Rutas CRUD para el módulo de inventarios
// GET    /api/productos          → lista todos los productos
// POST   /api/productos          → crea un producto nuevo
// PUT    /api/productos/:id      → actualiza un producto
// DELETE /api/productos/:id      → elimina un producto

const express = require("express");
const router  = express.Router();
const db      = require("../database");

// ── GET /api/productos ─────────────────────────────────────────
// Retorna todos los productos con el nombre de su categoría
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, c.nombre AS categoria_nombre
      FROM productos p
      LEFT JOIN categorias c ON p.categoria_id = c.id
      ORDER BY p.created_at DESC
    `);
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al obtener productos", error: err.message });
  }
});

// ── POST /api/productos ────────────────────────────────────────
// Crea un nuevo producto en el inventario
router.post("/", async (req, res) => {
  const { nombre, codigo_barras, categoria_id, cantidad, ubicacion } = req.body;
  if (!nombre) return res.status(400).json({ ok: false, message: "El nombre es obligatorio." });

  try {
    const [result] = await db.query(
      "INSERT INTO productos (nombre, codigo_barras, categoria_id, cantidad, ubicacion) VALUES (?,?,?,?,?)",
      [nombre, codigo_barras, categoria_id, cantidad || 0, ubicacion]
    );
    // Registra el movimiento de entrada inicial
    if (cantidad > 0) {
      await db.query(
        "INSERT INTO movimientos (producto_id, tipo, cantidad, ubicacion_destino, motivo) VALUES (?,?,?,?,?)",
        [result.insertId, "Entrada", cantidad, ubicacion, "Registro inicial"]
      );
    }
    res.status(201).json({ ok: true, message: "Producto creado exitosamente.", id: result.insertId });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al crear producto", error: err.message });
  }
});

// ── PUT /api/productos/:id ─────────────────────────────────────
// Actualiza los datos de un producto existente
router.put("/:id", async (req, res) => {
  const { nombre, codigo_barras, categoria_id, cantidad, ubicacion } = req.body;
  try {
    await db.query(
      "UPDATE productos SET nombre=?, codigo_barras=?, categoria_id=?, cantidad=?, ubicacion=? WHERE id=?",
      [nombre, codigo_barras, categoria_id, cantidad, ubicacion, req.params.id]
    );
    res.json({ ok: true, message: "Producto actualizado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al actualizar producto", error: err.message });
  }
});

// ── DELETE /api/productos/:id ──────────────────────────────────
// Elimina un producto por su ID
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM productos WHERE id=?", [req.params.id]);
    res.json({ ok: true, message: "Producto eliminado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al eliminar producto", error: err.message });
  }
});

module.exports = router;