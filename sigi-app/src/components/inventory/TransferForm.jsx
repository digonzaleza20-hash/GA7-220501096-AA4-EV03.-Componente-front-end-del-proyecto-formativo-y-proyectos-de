// Formulario de traslados conectado a la BD
// productos viene de InventoryPage cargado desde la API

import { useState } from "react";
import Button from "../shared/Button";

const UBICACIONES = ["Bodega A", "Bodega B", "Oficina 1", "Oficina 2", "Oficina 3"];

export default function TransferForm({ productos = [], onSubmit }) {
  const [form, setForm] = useState({
    producto_id: "", cantidad: "", ubicacion_origen: "", ubicacion_destino: ""
  });
  const [error, setError] = useState("");

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (!form.producto_id || !form.cantidad || !form.ubicacion_origen || !form.ubicacion_destino) {
      setError("Todos los campos son obligatorios."); return;
    }
    if (form.ubicacion_origen === form.ubicacion_destino) {
      setError("El origen y destino no pueden ser iguales."); return;
    }
    setError("");
    onSubmit({ ...form, cantidad: parseInt(form.cantidad) });
  };

  return (
    <div>
      <h2 style={{ marginBottom:"24px" }}>Realizar Traslado</h2>

      {/* Productos cargados desde la base de datos */}
      <label style={labelStyle}>Producto *</label>
      <select value={form.producto_id} onChange={handle("producto_id")} style={inputStyle}>
        <option value="">Selecciona un producto</option>
        {productos.map(p => (
          <option key={p.id} value={p.id}>
            {p.nombre} — Ubicación actual: {p.ubicacion}
          </option>
        ))}
      </select>

      <label style={labelStyle}>Cantidad a trasladar *</label>
      <input type="number" value={form.cantidad} onChange={handle("cantidad")}
        placeholder="Ej: 3" style={inputStyle} />

      {/* Selects de ubicación en fila */}
      <div style={{ display:"flex", gap:"16px" }}>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Ubicación origen *</label>
          <select value={form.ubicacion_origen} onChange={handle("ubicacion_origen")} style={inputStyle}>
            <option value="">Seleccionar</option>
            {UBICACIONES.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Ubicación destino *</label>
          <select value={form.ubicacion_destino} onChange={handle("ubicacion_destino")} style={inputStyle}>
            <option value="">Seleccionar</option>
            {UBICACIONES.map(u => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      {error && <p style={{ color:"#ef4444", fontSize:"14px", marginTop:"8px" }}>{error}</p>}

      <div style={{ marginTop:"16px" }}>
        <Button label="Registrar Traslado" onClick={handleSubmit} />
      </div>
    </div>
  );
}

const labelStyle = { display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px", marginTop:"16px" };
const inputStyle = { width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"16px", background:"white", boxSizing:"border-box", marginBottom:"4px" };