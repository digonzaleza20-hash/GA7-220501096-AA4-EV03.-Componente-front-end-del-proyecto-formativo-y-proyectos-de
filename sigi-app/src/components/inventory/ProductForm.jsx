// Formulario para registrar nuevos productos en el inventario
// Maneja su propio estado; al enviar llama al callback onSubmit del padre

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function ProductForm({ onSubmit }) {
  // Estado del formulario: cada campo tiene su propio valor
  const [form, setForm] = useState({ name:"", code:"", category:"", quantity:"" });

  // Actualiza el campo correspondiente sin sobreescribir los demás
  const handleChange = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = () => {
    if (form.name && form.code) onSubmit(form); // Solo envía si los campos obligatorios están llenos
  };

  return (
    <div>
      <h2 style={{ marginBottom:"24px" }}>Registrar Nuevo Producto</h2>
      <InputField label="Nombre del producto" value={form.name}     onChange={handleChange("name")}     placeholder="Ej: Silla ergonómica" />
      <InputField label="Código de barras"     value={form.code}     onChange={handleChange("code")}     placeholder="Ej: 7501234567890" />
      <InputField label="Categoría"            value={form.category} onChange={handleChange("category")} placeholder="Ej: Mobiliario" />
      <InputField label="Cantidad inicial"     type="number" value={form.quantity} onChange={handleChange("quantity")} placeholder="0" />
      <Button label="Guardar Producto" onClick={handleSubmit} />
    </div>
  );
}