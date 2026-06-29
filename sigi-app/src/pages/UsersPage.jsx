// Página del módulo de gestión de usuarios
// Lista los usuarios y permite crear o editar uno

import { useState } from "react";
import Header from "../components/shared/Header";
import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

export default function UsersPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null); // null = crear nuevo

  // Usuarios de ejemplo precargados
  const [users, setUsers] = useState([
    { id: 1, name: "Didier Aguirre", email: "didier@sigi.com", role: "Administrador" },
    { id: 2, name: "Ana Rodríguez",  email: "ana@sigi.com",    role: "Operador"      },
    { id: 3, name: "Carlos Pérez",   email: "carlos@sigi.com", role: "Viewer"        },
  ]);

  // Agrega un usuario nuevo o actualiza uno existente
  const handleSave = (userData) => {
    if (editingUser) {
      setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
    } else {
      setUsers(prev => [...prev, { id: Date.now(), ...userData }]);
    }
    setShowForm(false);
    setEditingUser(null);
  };

  // Abre el formulario precargado con los datos del usuario a editar
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        <div style={panelStyle}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
            <h2 style={{ fontSize:"22px", fontWeight:700 }}>Gestión de Usuarios</h2>
            {/* Abre el formulario para crear un usuario nuevo */}
            <button onClick={() => { setEditingUser(null); setShowForm(true); }} style={newBtnStyle}>
              + Nuevo Usuario
            </button>
          </div>

          {/* Tabla con la lista de usuarios registrados */}
          <UserTable users={users} onEdit={handleEdit} />
        </div>

        {/* Formulario de creación/edición (visible solo cuando showForm es true) */}
        {showForm && (
          <div style={panelStyle}>
            <h3 style={{ marginBottom:"20px", fontSize:"18px", fontWeight:600 }}>
              {editingUser ? "Editar Usuario" : "Nuevo Usuario"}
            </h3>
            <UserForm initialData={editingUser} onSubmit={handleSave} />
            <button onClick={() => setShowForm(false)} style={backBtnStyle}>
              ← Cancelar
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55))",
  display: "flex", flexDirection: "column", alignItems: "center"
};
const mainStyle   = { width: "100%", maxWidth: "1180px", padding: "40px 20px" };
const panelStyle  = {
  background: "rgba(255,255,255,0.96)", borderRadius: "20px",
  padding: "35px 40px", marginBottom: "30px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.18)"
};
const newBtnStyle = {
  background: "linear-gradient(135deg,#2563eb,#3b82f6)", color: "white",
  border: "none", borderRadius: "10px", padding: "10px 20px",
  fontSize: "15px", fontWeight: 600, cursor: "pointer"
};
const backBtnStyle = {
  marginTop: "16px", background: "none", border: "1px solid #cbd5e1",
  borderRadius: "8px", padding: "8px 18px", cursor: "pointer",
  color: "#64748b", fontSize: "14px"
};