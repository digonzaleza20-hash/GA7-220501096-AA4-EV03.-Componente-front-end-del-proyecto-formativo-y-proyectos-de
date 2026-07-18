// Gestión de usuarios conectada a la API y base de datos MySQL
// Carga, crea, edita y elimina usuarios directamente en la BD

import { useState, useEffect } from "react";
import { getUsuarios, crearUsuario, actualizarUsuario, eliminarUsuario } from "../services/usuariosService";
import Header from "../components/shared/Header";
import UserTable from "../components/users/UserTable";
import UserForm from "../components/users/UserForm";

export default function UsersPage() {
  const [users,       setUsers]       = useState([]);
  const [showForm,    setShowForm]    = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [feedback,    setFeedback]    = useState(null);  // mensaje de éxito o error
  const [loading,     setLoading]     = useState(true);  // estado de carga inicial

  // Carga los usuarios desde la BD al montar el componente
  useEffect(() => {
    fetchUsers();
  }, []);

  // Obtiene todos los usuarios de la API
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const result = await getUsuarios();
      if (result.ok) {
        setUsers(result.data);
      } else {
        showFeedbackMsg("❌ Error al cargar usuarios.", "error");
      }
    } catch (err) {
      showFeedbackMsg("❌ No se pudo conectar con el servidor.", "error");
    } finally {
      setLoading(false);
    }
  };

  // Crea o actualiza un usuario según si hay editingUser
  const handleSave = async (userData) => {
    try {
      let result;

      if (editingUser) {
        // Actualiza usuario existente en la BD
        result = await actualizarUsuario(editingUser.id, userData);
        if (result.ok) showFeedbackMsg("✅ Usuario actualizado correctamente.", "success");
        else showFeedbackMsg(`❌ ${result.message}`, "error");
      } else {
        // Crea nuevo usuario en la BD
        result = await crearUsuario(userData);
        if (result.ok) showFeedbackMsg("✅ Usuario creado. Ya puede iniciar sesión.", "success");
        else showFeedbackMsg(`❌ ${result.message}`, "error");
      }

      if (result.ok) {
        setShowForm(false);
        setEditingUser(null);
        fetchUsers(); // recarga la tabla desde la BD
      }
    } catch (err) {
      showFeedbackMsg("❌ Error de conexión con el servidor.", "error");
    }
  };

  // Abre el formulario con los datos del usuario a editar
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  // Elimina un usuario de la BD con confirmación previa
  const handleDelete = async (user) => {
    if (!window.confirm(`¿Eliminar a ${user.nombre} ${user.apellidos}?`)) return;

    try {
      const result = await eliminarUsuario(user.id);
      if (result.ok) {
        showFeedbackMsg(`🗑️ Usuario ${user.nombre} eliminado correctamente.`, "success");
        fetchUsers(); // recarga la tabla desde la BD
      } else {
        showFeedbackMsg(`❌ ${result.message}`, "error");
      }
    } catch (err) {
      showFeedbackMsg("❌ Error al eliminar el usuario.", "error");
    }
  };

  // Muestra un mensaje temporal que desaparece a los 3 segundos
  const showFeedbackMsg = (msg, type = "success") => {
    setFeedback({ msg, type });
    setTimeout(() => setFeedback(null), 3000);
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        {/* Mensaje de feedback temporal (éxito o error) */}
        {feedback && (
          <div style={feedback.type === "success" ? successFeedbackStyle : errorFeedbackStyle}>
            {feedback.msg}
          </div>
        )}

        <div style={panelStyle}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px" }}>
            <h2 style={{ fontSize:"22px", fontWeight:700 }}>Gestión de Usuarios</h2>
            <button
              onClick={() => { setEditingUser(null); setShowForm(true); }}
              style={newBtnStyle}
            >
              + Nuevo Usuario
            </button>
          </div>

          {/* Muestra spinner mientras carga o la tabla con los datos */}
          {loading
            ? <p style={{ textAlign:"center", color:"#94a3b8", padding:"24px" }}>
                Cargando usuarios...
              </p>
            : <UserTable users={users} onEdit={handleEdit} onDelete={handleDelete} />
          }
        </div>

        {/* Formulario de creación o edición */}
        {showForm && (
          <div style={panelStyle}>
            <h3 style={{ marginBottom:"20px", fontSize:"18px", fontWeight:600 }}>
              {editingUser ? `Editar: ${editingUser.nombre} ${editingUser.apellidos}` : "Nuevo Usuario"}
            </h3>
            <UserForm initialData={editingUser} onSubmit={handleSave} />
            <button onClick={() => { setShowForm(false); setEditingUser(null); }} style={backBtnStyle}>
              ← Cancelar
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

const pageStyle            = { minHeight:"100vh", background:"linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.55))", display:"flex", flexDirection:"column", alignItems:"center" };
const mainStyle            = { width:"100%", maxWidth:"1180px", padding:"40px 20px" };
const panelStyle           = { background:"rgba(255,255,255,0.96)", borderRadius:"20px", padding:"35px 40px", marginBottom:"30px", boxShadow:"0 20px 50px rgba(0,0,0,0.18)" };
const newBtnStyle          = { background:"linear-gradient(135deg,#2563eb,#3b82f6)", color:"white", border:"none", borderRadius:"10px", padding:"10px 20px", fontSize:"15px", fontWeight:600, cursor:"pointer" };
const backBtnStyle         = { marginTop:"16px", background:"none", border:"1px solid #cbd5e1", borderRadius:"8px", padding:"8px 18px", cursor:"pointer", color:"#64748b", fontSize:"14px" };
const successFeedbackStyle = { background:"#f0fdf4", border:"1px solid #86efac", borderRadius:"10px", padding:"14px 20px", marginBottom:"20px", color:"#166534", fontWeight:500, fontSize:"15px" };
const errorFeedbackStyle   = { background:"#fef2f2", border:"1px solid #fca5a5", borderRadius:"10px", padding:"14px 20px", marginBottom:"20px", color:"#991b1b", fontWeight:500, fontSize:"15px" };