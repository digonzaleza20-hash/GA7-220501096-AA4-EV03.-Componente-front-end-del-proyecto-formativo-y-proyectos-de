// Rutas para el módulo de movimientos de inventario
// GET  /api/movimientos          → lista todos los movimientos
// POST /api/movimientos          → registra un nuevo movimiento

const express = require("express");
const router  = express.Router();
const db      = require("../database");

// ── GET /api/movimientos ───────────────────────────────────────
// Retorna todos los movimientos con el nombre del producto
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT m.*, p.nombre AS producto_nombre
      FROM movimientos m
      LEFT JOIN productos p ON m.producto_id = p.id
      ORDER BY m.fecha DESC
    `);
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al obtener movimientos", error: err.message });
  }
});

// ── POST /api/movimientos (Actualizar Stock) ───────────────────
// Registra un ajuste de stock y actualiza la cantidad del producto
router.post("/stock", async (req, res) => {
  const { producto_id, nueva_cantidad, motivo } = req.body;
  if (!producto_id || nueva_cantidad === undefined) {
    return res.status(400).json({ ok: false, message: "Producto y cantidad son obligatorios." });
  }

  try {
    // Obtiene la cantidad actual para calcular la diferencia
    const [producto] = await db.query("SELECT cantidad FROM productos WHERE id=?", [producto_id]);
    if (producto.length === 0) return res.status(404).json({ ok: false, message: "Producto no encontrado." });

    const diferencia = nueva_cantidad - producto[0].cantidad;
    const tipo       = diferencia >= 0 ? "Entrada" : "Salida";

    // Actualiza la cantidad en la tabla productos
    await db.query("UPDATE productos SET cantidad=? WHERE id=?", [nueva_cantidad, producto_id]);

    // Registra el movimiento en el historial
    await db.query(
      "INSERT INTO movimientos (producto_id, tipo, cantidad, motivo) VALUES (?,?,?,?)",
      [producto_id, tipo, Math.abs(diferencia), motivo || "Ajuste de stock"]
    );

    res.json({ ok: true, message: "Stock actualizado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al actualizar stock", error: err.message });
  }
});

// ── POST /api/movimientos/traslado ─────────────────────────────
// Registra un traslado entre ubicaciones
router.post("/traslado", async (req, res) => {
  const { producto_id, cantidad, ubicacion_origen, ubicacion_destino } = req.body;
  if (!producto_id || !cantidad || !ubicacion_origen || !ubicacion_destino) {
    return res.status(400).json({ ok: false, message: "Todos los campos son obligatorios." });
  }

  try {
    // Actualiza la ubicación del producto en la tabla productos
    await db.query("UPDATE productos SET ubicacion=? WHERE id=?", [ubicacion_destino, producto_id]);

    // Registra el traslado en el historial
    await db.query(
      "INSERT INTO movimientos (producto_id, tipo, cantidad, ubicacion_origen, ubicacion_destino, motivo) VALUES (?,?,?,?,?,?)",
      [producto_id, "Traslado", cantidad, ubicacion_origen, ubicacion_destino, "Traslado entre ubicaciones"]
    );

    res.json({ ok: true, message: "Traslado registrado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al registrar traslado", error: err.message });
  }
});

module.exports = router;