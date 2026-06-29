// Formulario para crear o editar un usuario
// Si recibe initialData, precarga los campos para edición

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function UserForm({ initialData = null, onSubmit }) {
  // Si hay datos iniciales (edición), los precarga; si no, empieza vacío
  const [form, setForm] = useState({
    name:  initialData?.name  || "",
    email: initialData?.email || "",
    role:  initialData?.role  || "Viewer",
  });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (form.name && form.email && form.role) onSubmit(form);
  };

  return (
    <div>
      <InputField label="Nombre completo" value={form.name}  onChange={handle("name")}  placeholder="Ej: Didier Aguirre" />
      <InputField label="Email"           type="email" value={form.email} onChange={handle("email")} placeholder="usuario@sigi.com" />

      {/* Selector de rol — define los permisos del usuario en el sistema */}
      <label style={labelStyle}>Rol</label>
      <select value={form.role} onChange={handle("role")} style={selectStyle}>
        <option value="Administrador">Administrador — acceso total</option>
        <option value="Operador">Operador — inventarios y reportes</option>
        <option value="Viewer">Viewer — solo lectura</option>
      </select>

      <div style={{ marginTop: "8px" }}>
        <Button label={initialData ? "Guardar Cambios" : "Crear Usuario"} onClick={handleSubmit} />
      </div>
    </div>
  );
}

const labelStyle  = { display: "block", fontSize: "14px", color: "#475569", marginBottom: "6px" };
const selectStyle = {
  width: "100%", padding: "14px 16px", border: "1px solid #cbd5e1",
  borderRadius: "10px", fontSize: "16px", background: "white",
  marginBottom: "20px", cursor: "pointer"
};