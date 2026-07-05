// Formulario de usuario con campo de contraseña
// Al crear: contraseña obligatoria. Al editar: opcional (se mantiene si se deja vacía)

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function UserForm({ initialData = null, onSubmit }) {
  const [form, setForm] = useState({
    name:     initialData?.name     || "",
    email:    initialData?.email    || "",
    password: "",   // siempre vacía al abrir para edición por seguridad
    role:     initialData?.role     || "Viewer",
  });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.role) return;
    // Al editar: si dejó la contraseña vacía, conserva la original
    const dataToSave = {
      ...form,
      password: form.password || initialData?.password || "",
    };
    if (!initialData && !form.password) {
      alert("La contraseña es obligatoria para nuevos usuarios.");
      return;
    }
    onSubmit(dataToSave);
  };

  return (
    <div>
      <InputField label="Nombre completo" value={form.name}     onChange={handle("name")}     placeholder="Ej: Didier Aguirre" />
      <InputField label="Email"           type="email" value={form.email} onChange={handle("email")} placeholder="usuario@sigi.com" />
      <InputField
        label={initialData ? "Nueva contraseña (dejar vacío para no cambiar)" : "Contraseña"}
        type="password"
        value={form.password}
        onChange={handle("password")}
        placeholder="••••••••"
      />

      {/* Selector de rol */}
      <label style={labelStyle}>Rol</label>
      <select value={form.role} onChange={handle("role")} style={selectStyle}>
        <option value="Administrador">Administrador — acceso total</option>
        <option value="Operador">Operador — inventarios y reportes</option>
        <option value="Viewer">Viewer — solo lectura</option>
      </select>

      <div style={{ marginTop:"8px" }}>
        <Button label={initialData ? "Guardar Cambios" : "Crear Usuario"} onClick={handleSubmit} />
      </div>
    </div>
  );
}

const labelStyle  = { display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px" };
const selectStyle = { width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"16px", background:"white", marginBottom:"20px", cursor:"pointer" };