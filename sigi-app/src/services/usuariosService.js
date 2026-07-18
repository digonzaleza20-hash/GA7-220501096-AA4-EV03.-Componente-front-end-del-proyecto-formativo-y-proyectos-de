// Servicio que conecta el frontend con la API de usuarios
// Centraliza todas las llamadas HTTP para fácil mantenimiento

const API_URL = "http://localhost:3001/api/usuarios";

// Verifica credenciales en el servidor
export const loginUsuario = async (correo_electronico, contrasena) => {
  const res = await fetch(`${API_URL}/login`, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ correo_electronico, contrasena }),
  });
  return res.json();
};

// Obtiene todos los usuarios registrados
export const getUsuarios = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// Crea un nuevo usuario
export const crearUsuario = async (userData) => {
  const res = await fetch(API_URL, {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(userData),
  });
  return res.json();
};

// Actualiza un usuario existente por ID
export const actualizarUsuario = async (id, userData) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method:  "PUT",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(userData),
  });
  return res.json();
};

// Elimina un usuario por ID
export const eliminarUsuario = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  return res.json();
};