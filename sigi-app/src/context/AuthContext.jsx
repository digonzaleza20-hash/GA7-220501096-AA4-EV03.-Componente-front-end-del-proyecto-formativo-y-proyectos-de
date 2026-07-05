// Contexto global de autenticación
// Comparte la lista de usuarios entre LoginPage y UsersPage

import { createContext, useContext, useState } from "react";

// Lista inicial de usuarios del sistema
const INITIAL_USERS = [
  { id: 1, name: "Administrador", email: "admin@sigi.com",    password: "sigi2025",  role: "Administrador" },
  { id: 2, name: "Didier Aguirre", email: "didier@sigi.com",  password: "didier123", role: "Administrador" },
  { id: 3, name: "Ana Rodríguez",  email: "ana@sigi.com",     password: "oper2025",  role: "Operador"      },
  { id: 4, name: "Carlos Pérez",   email: "carlos@sigi.com",  password: "viewer123", role: "Viewer"        },
];

// Crea el contexto vacío
const AuthContext = createContext(null);

// Proveedor que envuelve toda la app y comparte el estado de usuarios
export function AuthProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_USERS);

  // Verifica credenciales y retorna el usuario si existe
  const login = (email, password) => {
    return users.find(u => u.email === email && u.password === password) || null;
  };

  // Agrega un usuario nuevo con ID único
  const addUser = (userData) => {
    const newUser = { ...userData, id: Date.now() };
    setUsers(prev => [...prev, newUser]);
  };

  // Actualiza los datos de un usuario existente por ID
  const updateUser = (id, userData) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...userData } : u));
  };

  // Elimina un usuario por ID
  const deleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <AuthContext.Provider value={{ users, login, addUser, updateUser, deleteUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para usar el contexto fácilmente en cualquier componente
export function useAuth() {
  return useContext(AuthContext);
}