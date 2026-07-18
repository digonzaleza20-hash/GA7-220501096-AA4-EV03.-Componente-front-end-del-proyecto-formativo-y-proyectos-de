// Configuración y conexión a la base de datos MySQL
// Usa las variables del archivo .env para evitar exponer credenciales

const mysql = require("mysql2/promise");
require("dotenv").config();

// Pool de conexiones: permite múltiples consultas simultáneas eficientemente
const pool = mysql.createPool({
  host:     process.env.DB_HOST,
  port:     process.env.DB_PORT,
  user:     process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit:    10,
});

module.exports = pool;