// Rutas de la API para gestión de usuarios
// GET    /api/usuarios          → lista todos los usuarios
// POST   /api/usuarios          → crea un usuario nuevo
// PUT    /api/usuarios/:id      → actualiza un usuario
// DELETE /api/usuarios/:id      → elimina un usuario
// POST   /api/usuarios/login    → valida credenciales

const express = require("express");
const router  = express.Router();
const db      = require("../database");
const bcrypt  = require("bcryptjs");

// ── GET /api/usuarios ──────────────────────────────────────────
// Retorna todos los usuarios sin exponer la contraseña
router.get("/", async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT id, nombre, apellidos, correo_electronico, numero_identificacion FROM usuarios_registro"
    );
    res.json({ ok: true, data: rows });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al obtener usuarios", error: err.message });
  }
});

// ── POST /api/usuarios/login ───────────────────────────────────
// Valida email y contraseña para el inicio de sesión
router.post("/login", async (req, res) => {
  const { correo_electronico, contrasena } = req.body;

  if (!correo_electronico || !contrasena) {
    return res.status(400).json({ ok: false, message: "Email y contraseña son obligatorios." });
  }

  try {
    const [rows] = await db.query(
      "SELECT * FROM usuarios_registro WHERE correo_electronico = ?",
      [correo_electronico]
    );

    if (rows.length === 0) {
      return res.status(401).json({ ok: false, message: "Error en la autenticación. Usuario no encontrado." });
    }

    const user = rows[0];

    // Compara la contraseña ingresada con la almacenada
    // Soporta tanto texto plano (datos actuales) como contraseñas encriptadas
    const passwordMatch =
      contrasena === user.contrasena ||
      (await bcrypt.compare(contrasena, user.contrasena));

    if (!passwordMatch) {
      return res.status(401).json({ ok: false, message: "Error en la autenticación. Contraseña incorrecta." });
    }

    // Retorna el usuario sin la contraseña
    const { contrasena: _, ...userSafe } = user;
    res.json({ ok: true, message: "¡Autenticación satisfactoria!", data: userSafe });

  } catch (err) {
    res.status(500).json({ ok: false, message: "Error en el servidor", error: err.message });
  }
});

// ── POST /api/usuarios ─────────────────────────────────────────
// Crea un nuevo usuario con contraseña encriptada
router.post("/", async (req, res) => {
  const { nombre, apellidos, correo_electronico, numero_identificacion, contrasena } = req.body;

  if (!nombre || !correo_electronico || !contrasena) {
    return res.status(400).json({ ok: false, message: "Nombre, email y contraseña son obligatorios." });
  }

  try {
    // Verifica que el email no esté ya registrado
    const [existing] = await db.query(
      "SELECT id FROM usuarios_registro WHERE correo_electronico = ?",
      [correo_electronico]
    );
    if (existing.length > 0) {
      return res.status(409).json({ ok: false, message: "Ya existe un usuario con ese email." });
    }

    // Encripta la contraseña antes de guardarla
    const hashedPassword = await bcrypt.hash(contrasena, 10);

    const [result] = await db.query(
      "INSERT INTO usuarios_registro (nombre, apellidos, correo_electronico, numero_identificacion, contrasena) VALUES (?, ?, ?, ?, ?)",
      [nombre, apellidos, correo_electronico, numero_identificacion, hashedPassword]
    );

    res.status(201).json({ ok: true, message: "Usuario creado exitosamente.", id: result.insertId });

  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al crear usuario", error: err.message });
  }
});

// ── PUT /api/usuarios/:id ──────────────────────────────────────
// Actualiza los datos de un usuario existente
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, apellidos, correo_electronico, numero_identificacion, contrasena } = req.body;

  try {
    // Si se envía nueva contraseña, la encripta; si no, mantiene la actual
    let query, params;

    if (contrasena) {
      const hashedPassword = await bcrypt.hash(contrasena, 10);
      query  = "UPDATE usuarios_registro SET nombre=?, apellidos=?, correo_electronico=?, numero_identificacion=?, contrasena=? WHERE id=?";
      params = [nombre, apellidos, correo_electronico, numero_identificacion, hashedPassword, id];
    } else {
      query  = "UPDATE usuarios_registro SET nombre=?, apellidos=?, correo_electronico=?, numero_identificacion=? WHERE id=?";
      params = [nombre, apellidos, correo_electronico, numero_identificacion, id];
    }

    await db.query(query, params);
    res.json({ ok: true, message: "Usuario actualizado correctamente." });

  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al actualizar usuario", error: err.message });
  }
});

// ── DELETE /api/usuarios/:id ───────────────────────────────────
// Elimina un usuario por su ID
router.delete("/:id", async (req, res) => {
  try {
    await db.query("DELETE FROM usuarios_registro WHERE id = ?", [req.params.id]);
    res.json({ ok: true, message: "Usuario eliminado correctamente." });
  } catch (err) {
    res.status(500).json({ ok: false, message: "Error al eliminar usuario", error: err.message });
  }
});

module.exports = router;