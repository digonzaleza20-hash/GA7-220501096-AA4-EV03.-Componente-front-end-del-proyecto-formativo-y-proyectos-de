// Formulario para registrar traslados de productos entre ubicaciones
// Valida que origen y destino no sean iguales antes de enviar

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

const LOCATIONS = ["Bodega A", "Bodega B", "Oficina 1", "Oficina 2", "Oficina 3"];

export default function TransferForm({ onSubmit }) {
  const [form, setForm] = useState({
    origin: "", destination: "", product: "", quantity: ""
  });
  const [error, setError] = useState("");

  const handle = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    // Evita traslados a la misma ubicación
    if (form.origin === form.destination) {
      setError("El origen y destino no pueden ser iguales.");
      return;
    }
    if (form.origin && form.destination && form.product && form.quantity) {
      setError("");
      onSubmit(form);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: "24px" }}>Realizar Traslado</h2>

      {/* Selects de ubicación en fila para comparar origen y destino fácilmente */}
      <div style={{ display: "flex", gap: "16px" }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Ubicación origen</label>
          <select value={form.origin} onChange={handle("origin")} style={selectStyle}>
            <option value="">Seleccionar</option>
            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Ubicación destino</label>
          <select value={form.destination} onChange={handle("destination")} style={selectStyle}>
            <option value="">Seleccionar</option>
            {LOCATIONS.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
        </div>
      </div>

      {/* Muestra el error si origen === destino */}
      {error && <p style={{ color: "#ef4444", fontSize: "14px", marginBottom: "12px" }}>{error}</p>}

      <InputField label="Producto"  value={form.product}  onChange={handle("product")}  placeholder="Nombre del producto" />
      <InputField label="Cantidad"  type="number" value={form.quantity} onChange={handle("quantity")} placeholder="Ej: 3" />

      <Button label="Registrar Traslado" onClick={handleSubmit} />
    </div>
  );
}

const labelStyle  = { display: "block", fontSize: "14px", color: "#475569", marginBottom: "6px" };
const selectStyle = {
  width: "100%", padding: "14px 16px", border: "1px solid #cbd5e1",
  borderRadius: "10px", fontSize: "16px", background: "white",
  marginBottom: "20px", cursor: "pointer"
};