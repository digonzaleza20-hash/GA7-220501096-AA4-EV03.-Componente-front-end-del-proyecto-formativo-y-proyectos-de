// Formulario adaptado a los campos de la tabla usuarios_registro
// nombre, apellidos, correo_electronico, numero_identificacion, contrasena

import { useState } from "react";
import Button from "../shared/Button";

export default function UserForm({ initialData = null, onSubmit }) {
  const [form, setForm] = useState({
    nombre:                 initialData?.nombre                 || "",
    apellidos:              initialData?.apellidos              || "",
    correo_electronico:     initialData?.correo_electronico     || "",
    numero_identificacion:  initialData?.numero_identificacion  || "",
    contrasena:             "", // siempre vacía por seguridad al editar
  });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    // Valida campos obligatorios
    if (!form.nombre || !form.correo_electronico) {
      alert("Nombre y email son obligatorios.");
      return;
    }
    // Al crear, la contraseña es obligatoria
    if (!initialData && !form.contrasena) {
      alert("La contraseña es obligatoria para nuevos usuarios.");
      return;
    }
    // Si edita y deja contraseña vacía, conserva la original
    const dataToSave = {
      ...form,
      contrasena: form.contrasena || initialData?.contrasena || "",
    };
    onSubmit(dataToSave);
  };

  return (
    <div>
      {/* Fila: nombre y apellidos */}
      <div style={{ display:"flex", gap:"16px" }}>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Nombre</label>
          <input value={form.nombre} onChange={handle("nombre")}
            placeholder="Ej: Edgar" style={inputStyle} />
        </div>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Apellidos</label>
          <input value={form.apellidos} onChange={handle("apellidos")}
            placeholder="Ej: Gonzalez Aguirre" style={inputStyle} />
        </div>
      </div>

      {/* Email */}
      <label style={labelStyle}>Correo electrónico</label>
      <input type="email" value={form.correo_electronico}
        onChange={handle("correo_electronico")}
        placeholder="usuario@email.com" style={inputStyle} />

      {/* Número de identificación */}
      <label style={labelStyle}>Número de identificación</label>
      <input value={form.numero_identificacion}
        onChange={handle("numero_identificacion")}
        placeholder="Ej: 1109388820" style={inputStyle} />

      {/* Contraseña */}
      <label style={labelStyle}>
        {initialData ? "Nueva contraseña (dejar vacío para no cambiar)" : "Contraseña"}
      </label>
      <input type="password" value={form.contrasena}
        onChange={handle("contrasena")}
        placeholder="••••••••" style={inputStyle} />

      <div style={{ marginTop:"8px" }}>
        <Button
          label={initialData ? "Guardar Cambios" : "Crear Usuario"}
          onClick={handleSubmit}
        />
      </div>
    </div>
  );
}

const labelStyle = { display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px", marginTop:"16px" };
const inputStyle = { width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"16px", background:"white", boxSizing:"border-box" };