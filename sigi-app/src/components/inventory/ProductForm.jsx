// Formulario conectado a la API
// categorias y onSubmit vienen de InventoryPage que los carga desde la BD

import { useState } from "react";
import Button from "../shared/Button";

// Ubicaciones disponibles en el sistema
const UBICACIONES = ["Bodega A", "Bodega B", "Oficina 1", "Oficina 2", "Oficina 3"];

export default function ProductForm({ categorias = [], onSubmit }) {
  const [form, setForm] = useState({
    nombre: "", codigo_barras: "", categoria_id: "", cantidad: "", ubicacion: ""
  });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.nombre) { alert("El nombre es obligatorio."); return; }
    if (!form.ubicacion) { alert("Selecciona una ubicación."); return; }
    onSubmit(form);
  };

  return (
    <div>
      <h2 style={{ marginBottom:"24px" }}>Registrar Nuevo Producto</h2>

      <label style={labelStyle}>Nombre del producto *</label>
      <input value={form.nombre} onChange={handle("nombre")}
        placeholder="Ej: Silla ergonómica" style={inputStyle} />

      <label style={labelStyle}>Código de barras</label>
      <input value={form.codigo_barras} onChange={handle("codigo_barras")}
        placeholder="Ej: 7501234567890" style={inputStyle} />

      {/* Categorías cargadas desde la base de datos */}
      <label style={labelStyle}>Categoría</label>
      <select value={form.categoria_id} onChange={handle("categoria_id")} style={inputStyle}>
        <option value="">Selecciona una categoría</option>
        {categorias.map(c => (
          <option key={c.id} value={c.id}>{c.nombre}</option>
        ))}
      </select>

      <label style={labelStyle}>Cantidad inicial</label>
      <input type="number" value={form.cantidad} onChange={handle("cantidad")}
        placeholder="0" style={inputStyle} min="0" />

      {/* Desplegable de ubicaciones disponibles en el sistema */}
      <label style={labelStyle}>Ubicación *</label>
      <select value={form.ubicacion} onChange={handle("ubicacion")} style={inputStyle}>
        <option value="">Selecciona una ubicación</option>
        {UBICACIONES.map(u => (
          <option key={u} value={u}>{u}</option>
        ))}
      </select>

      {/* Vista previa de lo que se va a guardar */}
      {form.ubicacion && (
        <div style={previewStyle}>
          📍 El producto se registrará en: <strong>{form.ubicacion}</strong>
        </div>
      )}

      <div style={{ marginTop:"16px" }}>
        <Button label="Guardar Producto" onClick={handleSubmit} />
      </div>
    </div>
  );
}

const labelStyle  = { display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px", marginTop:"16px" };
const inputStyle  = { width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"16px", background:"white", boxSizing:"border-box", marginBottom:"4px" };
const previewStyle = { background:"#eff6ff", border:"1px solid #bfdbfe", borderRadius:"8px", padding:"10px 14px", marginTop:"8px", fontSize:"14px", color:"#1e40af" };