// Formulario de actualización de stock conectado a la BD
// productos viene de InventoryPage cargado desde la API

import { useState } from "react";
import Button from "../shared/Button";

export default function StockUpdateForm({ productos = [], onSubmit }) {
  const [form, setForm] = useState({ producto_id: "", nueva_cantidad: "", motivo: "" });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.producto_id || form.nueva_cantidad === "") {
      alert("Selecciona un producto e ingresa la nueva cantidad.");
      return;
    }
    onSubmit({ ...form, nueva_cantidad: parseInt(form.nueva_cantidad) });
  };

  return (
    <div>
      <h2 style={{ marginBottom:"24px" }}>Actualizar Stock</h2>

      {/* Productos cargados desde la base de datos */}
      <label style={labelStyle}>Producto *</label>
      <select value={form.producto_id} onChange={handle("producto_id")} style={inputStyle}>
        <option value="">Selecciona un producto</option>
        {productos.map(p => (
          <option key={p.id} value={p.id}>
            {p.nombre} — Stock actual: {p.cantidad} ({p.ubicacion})
          </option>
        ))}
      </select>

      <label style={labelStyle}>Nueva cantidad *</label>
      <input type="number" value={form.nueva_cantidad} onChange={handle("nueva_cantidad")}
        placeholder="Ej: 25" style={inputStyle} />

      <label style={labelStyle}>Motivo del ajuste</label>
      <select value={form.motivo} onChange={handle("motivo")} style={inputStyle}>
        <option value="">Selecciona un motivo</option>
        <option value="Conteo físico">Conteo físico</option>
        <option value="Devolución">Devolución</option>
        <option value="Daño o pérdida">Daño o pérdida</option>
        <option value="Nueva compra">Nueva compra</option>
      </select>

      <div style={{ marginTop:"16px" }}>
        <Button label="Guardar Ajuste" onClick={handleSubmit} />
      </div>
    </div>
  );
}

const labelStyle = { display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px", marginTop:"16px" };
const inputStyle = { width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"16px", background:"white", boxSizing:"border-box", marginBottom:"4px" };