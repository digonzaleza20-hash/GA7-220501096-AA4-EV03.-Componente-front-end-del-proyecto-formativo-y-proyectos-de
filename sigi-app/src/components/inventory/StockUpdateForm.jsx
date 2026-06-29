// Formulario para ajustar la cantidad de un producto existente
// Requiere seleccionar el producto, la nueva cantidad y el motivo del ajuste

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function StockUpdateForm({ onSubmit }) {
  const [form, setForm] = useState({ productId: "", newQuantity: "", reason: "" });

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    // Valida que los tres campos obligatorios estén llenos antes de enviar
    if (form.productId && form.newQuantity && form.reason) onSubmit(form);
  };

  return (
    <div>
      <h2 style={{ marginBottom: "24px" }}>Actualizar Stock</h2>

      {/* Select con productos disponibles — en producción vendría de una API */}
      <label style={labelStyle}>Producto</label>
      <select value={form.productId} onChange={handle("productId")} style={selectStyle}>
        <option value="">Selecciona un producto</option>
        <option value="1">Silla ergonómica</option>
        <option value="2">Monitor 24''</option>
        <option value="3">Teclado USB</option>
      </select>

      <InputField
        label="Nueva cantidad"
        type="number"
        value={form.newQuantity}
        onChange={handle("newQuantity")}
        placeholder="Ej: 25"
      />

      {/* Motivo del ajuste: importante para el historial de movimientos */}
      <label style={labelStyle}>Motivo del ajuste</label>
      <select value={form.reason} onChange={handle("reason")} style={selectStyle}>
        <option value="">Selecciona un motivo</option>
        <option value="conteo">Conteo físico</option>
        <option value="devolucion">Devolución</option>
        <option value="dano">Daño o pérdida</option>
        <option value="compra">Nueva compra</option>
      </select>

      <div style={{ marginTop: "24px" }}>
        <Button label="Guardar Ajuste" onClick={handleSubmit} />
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