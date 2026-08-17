// Formulario de actualización de stock con filtros por ubicación y categoría
// Muestra los productos de la BD filtrados dinámicamente

import { useState, useMemo } from "react";
import Button from "../shared/Button";

const UBICACIONES = ["Todas", "Bodega A", "Bodega B", "Bodega a", "Oficina 1", "Oficina 2", "Oficina 3"];

export default function StockUpdateForm({ productos = [], categorias = [], onSubmit }) {
  const [filtroUbicacion,  setFiltroUbicacion]  = useState("Todas");
  const [filtroCategoria,  setFiltroCategoria]  = useState("Todas");
  const [productoSeleccionado, setProductoSeleccionado] = useState(null);
  const [nuevaCantidad,    setNuevaCantidad]    = useState("");
  const [motivo,           setMotivo]           = useState("");

  // Filtra los productos según ubicación y categoría seleccionadas
  const productosFiltrados = useMemo(() => {
    return productos.filter(p => {
      const matchUbicacion = filtroUbicacion === "Todas" ||
        p.ubicacion?.toLowerCase() === filtroUbicacion.toLowerCase();
      const matchCategoria = filtroCategoria === "Todas" ||
        String(p.categoria_id) === String(filtroCategoria);
      return matchUbicacion && matchCategoria;
    });
  }, [productos, filtroUbicacion, filtroCategoria]);

  const handleSeleccionar = (producto) => {
    setProductoSeleccionado(producto);
    setNuevaCantidad(producto.cantidad); // precarga la cantidad actual
  };

  const handleSubmit = () => {
    if (!productoSeleccionado) { alert("Selecciona un producto."); return; }
    if (nuevaCantidad === "")   { alert("Ingresa la nueva cantidad."); return; }
    if (!motivo)                { alert("Selecciona un motivo."); return; }
    onSubmit({
      producto_id:    productoSeleccionado.id,
      nueva_cantidad: parseInt(nuevaCantidad),
      motivo
    });
  };

  const getCategoryName = (id) => categorias.find(c => c.id === id)?.nombre || "—";
  const diferencia = productoSeleccionado
    ? parseInt(nuevaCantidad || 0) - productoSeleccionado.cantidad
    : 0;

  return (
    <div>
      <h2 style={{ marginBottom:"24px", fontSize:"22px", fontWeight:700 }}>
        Actualizar Stock
      </h2>

      {/* ── Filtros ── */}
      <div style={filtrosContainerStyle}>
        <h3 style={{ fontSize:"15px", fontWeight:600, marginBottom:"12px", color:"#475569" }}>
          🔍 Filtrar productos
        </h3>
        <div style={{ display:"flex", gap:"16px", flexWrap:"wrap" }}>
          <div style={{ flex:1, minWidth:"180px" }}>
            <label style={labelStyle}>Ubicación</label>
            <select
              value={filtroUbicacion}
              onChange={e => { setFiltroUbicacion(e.target.value); setProductoSeleccionado(null); }}
              style={selectStyle}
            >
              {UBICACIONES.map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>
          <div style={{ flex:1, minWidth:"180px" }}>
            <label style={labelStyle}>Categoría</label>
            <select
              value={filtroCategoria}
              onChange={e => { setFiltroCategoria(e.target.value); setProductoSeleccionado(null); }}
              style={selectStyle}
            >
              <option value="Todas">Todas</option>
              {categorias.map(c => (
                <option key={c.id} value={c.id}>{c.nombre}</option>
              ))}
            </select>
          </div>
        </div>
        <p style={{ fontSize:"13px", color:"#94a3b8", marginTop:"8px" }}>
          Mostrando {productosFiltrados.length} de {productos.length} productos
        </p>
      </div>

      {/* ── Tabla de productos filtrados ── */}
      <div style={tableContainerStyle}>
        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"14px" }}>
          <thead>
            <tr style={{ background:"#f1f5f9" }}>
              <th style={thStyle}>Producto</th>
              <th style={thStyle}>Código</th>
              <th style={thStyle}>Categoría</th>
              <th style={thStyle}>Stock actual</th>
              <th style={thStyle}>Ubicación</th>
              <th style={thStyle}>Acción</th>
            </tr>
          </thead>
          <tbody>
            {productosFiltrados.length === 0
              ? (
                <tr>
                  <td colSpan={6} style={{ padding:"24px", textAlign:"center", color:"#94a3b8" }}>
                    No hay productos con los filtros seleccionados
                  </td>
                </tr>
              )
              : productosFiltrados.map(p => {
                const isSelected = productoSeleccionado?.id === p.id;
                return (
                  <tr key={p.id} style={{
                    borderBottom: "1px solid #e2e8f0",
                    background: isSelected ? "#eff6ff" : "white",
                    transition: "background 0.2s"
                  }}>
                    <td style={tdStyle}>
                      <strong>{p.nombre}</strong>
                    </td>
                    <td style={{ ...tdStyle, color:"#94a3b8", fontFamily:"monospace" }}>
                      {p.codigo_barras || "—"}
                    </td>
                    <td style={tdStyle}>
                      <span style={categoryBadgeStyle}>
                        {getCategoryName(p.categoria_id)}
                      </span>
                    </td>
                    <td style={{ ...tdStyle, textAlign:"center" }}>
                      <span style={{
                        fontWeight: 700,
                        color: p.cantidad <= 5 ? "#ef4444" : p.cantidad <= 15 ? "#f59e0b" : "#166534"
                      }}>
                        {p.cantidad}
                      </span>
                      {/* Alerta visual si el stock es bajo */}
                      {p.cantidad <= 5 && (
                        <span style={{ marginLeft:"6px", fontSize:"12px", color:"#ef4444" }}>
                          ⚠️ Bajo
                        </span>
                      )}
                    </td>
                    <td style={tdStyle}>{p.ubicacion || "—"}</td>
                    <td style={tdStyle}>
                      <button
                        onClick={() => handleSeleccionar(p)}
                        style={{
                          ...actionBtnStyle,
                          background: isSelected ? "#2563eb" : "white",
                          color:      isSelected ? "white"    : "#2563eb",
                        }}
                      >
                        {isSelected ? "✓ Seleccionado" : "Seleccionar"}
                      </button>
                    </td>
                  </tr>
                );
              })
            }
          </tbody>
        </table>
      </div>

      {/* ── Panel de actualización (aparece al seleccionar un producto) ── */}
      {productoSeleccionado && (
        <div style={updatePanelStyle}>
          <h3 style={{ fontSize:"16px", fontWeight:700, marginBottom:"16px", color:"#1e2937" }}>
            ✏️ Actualizando: <span style={{ color:"#2563eb" }}>{productoSeleccionado.nombre}</span>
          </h3>

          {/* Información del producto seleccionado */}
          <div style={{ display:"flex", gap:"20px", flexWrap:"wrap", marginBottom:"20px" }}>
            <div style={infoChipStyle}>
              <span style={{ color:"#64748b", fontSize:"12px" }}>Stock actual</span>
              <strong style={{ fontSize:"20px", color:"#1e2937" }}>{productoSeleccionado.cantidad}</strong>
            </div>
            <div style={infoChipStyle}>
              <span style={{ color:"#64748b", fontSize:"12px" }}>Ubicación</span>
              <strong style={{ fontSize:"16px", color:"#1e2937" }}>{productoSeleccionado.ubicacion}</strong>
            </div>
            <div style={infoChipStyle}>
              <span style={{ color:"#64748b", fontSize:"12px" }}>Categoría</span>
              <strong style={{ fontSize:"16px", color:"#1e2937" }}>
                {getCategoryName(productoSeleccionado.categoria_id)}
              </strong>
            </div>
          </div>

          <div style={{ display:"flex", gap:"16px", flexWrap:"wrap" }}>
            <div style={{ flex:1, minWidth:"160px" }}>
              <label style={labelStyle}>Nueva cantidad *</label>
              <input
                type="number" min="0"
                value={nuevaCantidad}
                onChange={e => setNuevaCantidad(e.target.value)}
                style={inputStyle}
              />
              {/* Muestra la diferencia en tiempo real */}
              {nuevaCantidad !== "" && (
                <p style={{
                  fontSize:"13px", marginTop:"4px",
                  color: diferencia > 0 ? "#166534" : diferencia < 0 ? "#991b1b" : "#64748b"
                }}>
                  {diferencia > 0 ? `↑ Se agregarán ${diferencia} unidades`
                   : diferencia < 0 ? `↓ Se retirarán ${Math.abs(diferencia)} unidades`
                   : "Sin cambios en la cantidad"}
                </p>
              )}
            </div>
            <div style={{ flex:1, minWidth:"160px" }}>
              <label style={labelStyle}>Motivo del ajuste *</label>
              <select value={motivo} onChange={e => setMotivo(e.target.value)} style={selectStyle}>
                <option value="">Selecciona un motivo</option>
                <option value="Conteo físico">Conteo físico</option>
                <option value="Devolución">Devolución</option>
                <option value="Daño o pérdida">Daño o pérdida</option>
                <option value="Nueva compra">Nueva compra</option>
                <option value="Ajuste manual">Ajuste manual</option>
              </select>
            </div>
          </div>

          <div style={{ marginTop:"20px", display:"flex", gap:"12px" }}>
            <Button label="Guardar Ajuste" onClick={handleSubmit} />
            <button
              onClick={() => setProductoSeleccionado(null)}
              style={{ background:"none", border:"1px solid #cbd5e1", borderRadius:"8px",
                padding:"10px 20px", cursor:"pointer", color:"#64748b", fontSize:"15px" }}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Estilos ────────────────────────────────────────────────────
const labelStyle          = { display:"block", fontSize:"13px", color:"#475569", marginBottom:"6px", fontWeight:500 };
const selectStyle         = { width:"100%", padding:"10px 14px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"15px", background:"white", cursor:"pointer" };
const inputStyle          = { width:"100%", padding:"10px 14px", border:"1px solid #cbd5e1", borderRadius:"10px", fontSize:"15px", background:"white", boxSizing:"border-box" };
const thStyle             = { padding:"12px 16px", textAlign:"left", fontWeight:600, color:"#374151", fontSize:"13px" };
const tdStyle             = { padding:"12px 16px" };
const actionBtnStyle      = { border:"1px solid #2563eb", borderRadius:"8px", padding:"6px 16px", cursor:"pointer", fontSize:"13px", fontWeight:600, transition:"all 0.2s" };
const categoryBadgeStyle  = { background:"#eff6ff", color:"#1d4ed8", padding:"3px 10px", borderRadius:"20px", fontSize:"12px", fontWeight:600 };
const filtrosContainerStyle = { background:"#f8fafc", border:"1px solid #e2e8f0", borderRadius:"12px", padding:"16px 20px", marginBottom:"20px" };
const tableContainerStyle = { border:"1px solid #e2e8f0", borderRadius:"12px", overflow:"hidden", marginBottom:"20px" };
const updatePanelStyle    = { background:"#eff6ff", border:"1.5px solid #bfdbfe", borderRadius:"14px", padding:"24px 28px" };
const infoChipStyle       = { background:"white", border:"1px solid #e2e8f0", borderRadius:"10px", padding:"12px 20px", display:"flex", flexDirection:"column", gap:"4px", minWidth:"100px" };