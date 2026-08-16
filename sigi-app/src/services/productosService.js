// Servicio que conecta el frontend con la API de productos e inventario

const API = "http://localhost:3001/api";

// ── Productos ──────────────────────────────────────────────────
export const getProductos = async () => {
  const res = await fetch(`${API}/productos`);
  return res.json();
};

export const crearProducto = async (data) => {
  const res = await fetch(`${API}/productos`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const actualizarProducto = async (id, data) => {
  const res = await fetch(`${API}/productos/${id}`, {
    method: "PUT", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const eliminarProducto = async (id) => {
  const res = await fetch(`${API}/productos/${id}`, { method: "DELETE" });
  return res.json();
};

// ── Movimientos ────────────────────────────────────────────────
export const getMovimientos = async () => {
  const res = await fetch(`${API}/movimientos`);
  return res.json();
};

export const actualizarStock = async (data) => {
  const res = await fetch(`${API}/movimientos/stock`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

export const registrarTraslado = async (data) => {
  const res = await fetch(`${API}/movimientos/traslado`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};

// ── Categorías ─────────────────────────────────────────────────
export const getCategorias = async () => {
  const res = await fetch(`${API}/categorias`);
  return res.json();
};

// ── Reportes ───────────────────────────────────────────────────
export const getReportes = async () => {
  const res = await fetch(`${API}/reportes`);
  return res.json();
};

export const guardarReporte = async (data) => {
  const res = await fetch(`${API}/reportes`, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};