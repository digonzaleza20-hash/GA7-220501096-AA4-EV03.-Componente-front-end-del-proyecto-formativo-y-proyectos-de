// Gestión de usuarios conectada al contexto global
// Los usuarios creados aquí también se validan en el login

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Header from "../components/shared/Header";
import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

export default function UsersPage() {
  const { users, addUser, updateUser, deleteUser } = useAuth();
  const [showForm,    setShowForm]    = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [feedback,    setFeedback]    = useState(null); // mensaje de confirmación

  // Guarda usuario nuevo o actualiza uno existente
  const handleSave = (userData) => {
    if (editingUser) {
      updateUser(editingUser.id, userData);
      showFeedback("✅ Usuario actualizado correctamente.");
    } else {
      addUser(userData);
      showFeedback("✅ Usuario creado. Ya puede iniciar sesión en el sistema.");
    }
    setShowForm(false);
    setEditingUser(null);
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = (user) => {
    if (window.confirm(`¿Eliminar a ${user.name}?`)) {
      deleteUser(user.id);
      showFeedback(`🗑️ Usuario ${user.name} eliminado.`);
    }
  };

  // Muestra un mensaje de feedback que desaparece a los 3 segundos
  const showFeedback = (msg) => {
    setFeedback(msg);
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        {/* Mensaje de confirmación temporal */}
        {feedback && (
          <div style={feedbackStyle}>{feedback}</div>
        )}

        <div style={panelStyle}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
            <h2 style={{ fontSize:"22px", fontWeight:700 }}>Gestión de Usuarios</h2>
            <button onClick={() => { setEditingUser(null); setShowForm(true); }} style={newBtnStyle}>
              + Nuevo Usuario
            </button>
          </div>

          {/* Tabla con todos los usuarios registrados en el contexto */}
          <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
        </div>

        {/* Formulario de creación o edición */}
        {showForm && (
          <div style={panelStyle}>
            <h3 style={{ marginBottom:"20px", fontSize:"18px", fontWeight:600 }}>
              {editingUser ? `Editar: ${editingUser.name}` : "Nuevo Usuario"}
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

const pageStyle    = { minHeight:"100vh", background:"linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.55))", display:"flex", flexDirection:"column", alignItems:"center" };
const mainStyle    = { width:"100%", maxWidth:"1180px", padding:"40px 20px" };
const panelStyle   = { background:"rgba(255,255,255,0.96)", borderRadius:"20px", padding:"35px 40px", marginBottom:"30px", boxShadow:"0 20px 50px rgba(0,0,0,0.18)" };
const newBtnStyle  = { background:"linear-gradient(135deg,#2563eb,#3b82f6)", color:"white", border:"none", borderRadius:"10px", padding:"10px 20px", fontSize:"15px", fontWeight:600, cursor:"pointer" };
const backBtnStyle = { marginTop:"16px", background:"none", border:"1px solid #cbd5e1", borderRadius:"8px", padding:"8px 18px", cursor:"pointer", color:"#64748b", fontSize:"14px" };
const feedbackStyle = { background:"#f0fdf4", border:"1px solid #86efac", borderRadius:"10px", padding:"14px 20px", marginBottom:"20px", color:"#166534", fontWeight:500, fontSize:"15px" };