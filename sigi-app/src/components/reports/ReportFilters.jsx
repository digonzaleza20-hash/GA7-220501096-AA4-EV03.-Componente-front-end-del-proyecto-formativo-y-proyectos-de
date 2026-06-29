// Formulario de filtros del módulo de reportes
// Al hacer clic en "Filtrar" llama a onFilter con los valores seleccionados

import { useState } from "react";
import Button from "../shared/Button";

export default function ReportFilters({ onFilter }) {
  const [filters, setFilters] = useState({ category:"", location:"", from:"", to:"" });

  const handle = (field) => (e) => setFilters(prev => ({ ...prev, [field]: e.target.value }));

  const inputStyle = { width:"100%", padding:"10px 14px", border:"1px solid #cbd5e1",
    borderRadius:"10px", fontSize:"15px", marginBottom:"16px" };

  return (
    <div>
      <h2 style={{ marginBottom:"20px" }}>Filtrar Inventario</h2>

      {/* Select de categoría con opciones de ejemplo */}
      <label style={labelStyle}>Categoría</label>
      <select value={filters.category} onChange={handle("category")} style={inputStyle}>
        <option value="">Todas</option>
        <option value="mobiliario">Mobiliario</option>
        <option value="electronico">Electrónico</option>
        <option value="consumible">Consumible</option>
      </select>

      <label style={labelStyle}>Ubicación</label>
      <input type="text" value={filters.location} onChange={handle("location")}
        placeholder="Bodega, oficina…" style={inputStyle} />

      {/* Rango de fechas para filtrar reportes por período */}
      <div style={{ display:"flex", gap:"12px" }}>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Desde</label>
          <input type="date" value={filters.from} onChange={handle("from")} style={inputStyle} />
        </div>
        <div style={{ flex:1 }}>
          <label style={labelStyle}>Hasta</label>
          <input type="date" value={filters.to} onChange={handle("to")} style={inputStyle} />
        </div>
      </div>

      <Button label="Filtrar Inventario" onClick={() => onFilter(filters)} />
    </div>
  );
}

const labelStyle = { display:"block", fontSize:"13px", color:"#475569", marginBottom:"4px" };