// Contenedor de tarjetas con fondo con gradiente sutil
// para que las tarjetas resalten visualmente del panel

import ActionCard from "../shared/ActionCard";

export default function InventoryActionsGrid({ onNewProduct, onUpdateStock, onTransfer }) {
  return (
    <div style={panelStyle}>
      <h1 style={{ fontSize: "29px", fontWeight: 700, textAlign: "center", marginBottom: "40px", color: "#1e2937" }}>
        Módulo de Inventarios
      </h1>

      {/* Contenedor con padding generoso para que las tarjetas "floten" */}
      <div style={{ display: "flex", justifyContent: "center", gap: "32px", flexWrap: "wrap", padding: "10px 0 20px" }}>
        <ActionCard
          icon="📦➕"
          title="Registrar Nuevos Productos"
          description="Alta de productos y código de barras"
          btnLabel="Nuevo Producto"
          onAction={onNewProduct}
        />
        <ActionCard
          icon="📈"
          title="Actualizar Stock Existente"
          description="Ajustes de inventario y conteos"
          btnLabel="Actualizar Stock"
          onAction={onUpdateStock}
        />
        <ActionCard
          icon="🔄📦"
          title="Realizar Traslados"
          description="Movimientos entre ubicaciones"
          btnLabel="Nuevo Traslado"
          onAction={onTransfer}
        />
      </div>
    </div>
  );
}

const panelStyle = {
  // Gradiente muy sutil de azul claro a blanco para diferenciar el fondo del panel
  background: "linear-gradient(160deg, #e8f0fe 0%, #f8faff 40%, #ffffff 100%)",
  borderRadius: "24px",
  padding: "45px 50px 55px",
  boxShadow: "0 25px 60px rgba(0,0,0,0.15)",
  // Borde azul muy sutil que enmarca el panel
  border: "1px solid #dbeafe",
};