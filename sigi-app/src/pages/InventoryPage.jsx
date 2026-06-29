// Página del módulo de inventarios
// Controla qué formulario se muestra según la acción seleccionada

import { useState } from "react";
import Header from "../components/shared/Header";
import InventoryActionsGrid from "../components/inventory/InventoryActionsGrid";
import ProductForm from "../components/inventory/ProductForm";
import StockUpdateForm from "../components/inventory/StockUpdateForm";
import TransferForm from "../components/inventory/TransferForm";
import MovementsTable from "../components/inventory/MovementsTable";

// Vista activa: null = solo tarjetas, o el nombre del formulario a mostrar
export default function InventoryPage() {
  const [activeView, setActiveView] = useState(null);

  // Datos de ejemplo para la tabla de movimientos
  const sampleMovements = [
    { date: "2025-06-01", product: "Silla ergonómica", type: "Entrada",  quantity: 10, location: "Bodega A" },
    { date: "2025-06-03", product: "Monitor 24''",     type: "Traslado", quantity: 2,  location: "Oficina 3" },
    { date: "2025-06-05", product: "Teclado USB",      type: "Salida",   quantity: 5,  location: "Bodega B" },
  ];

  // Renderiza el formulario correspondiente a la acción elegida
  const renderActiveForm = () => {
    if (activeView === "product")  return <ProductForm     onSubmit={(d) => { console.log(d); setActiveView(null); }} />;
    if (activeView === "stock")    return <StockUpdateForm onSubmit={(d) => { console.log(d); setActiveView(null); }} />;
    if (activeView === "transfer") return <TransferForm    onSubmit={(d) => { console.log(d); setActiveView(null); }} />;
    return null;
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        {/* Tarjetas de acción — cada botón activa una vista distinta */}
        <InventoryActionsGrid
          onNewProduct={()  => setActiveView("product")}
          onUpdateStock={()  => setActiveView("stock")}
          onTransfer={()    => setActiveView("transfer")}
        />

        {/* Formulario activo (aparece bajo las tarjetas) */}
        {activeView && (
          <div style={formWrapperStyle}>
            {renderActiveForm()}
            {/* Botón para volver a las tarjetas sin guardar */}
            <button onClick={() => setActiveView(null)} style={backBtnStyle}>
              ← Volver
            </button>
          </div>
        )}

        {/* Tabla de movimientos siempre visible al fondo */}
        <div style={formWrapperStyle}>
          <MovementsTable movements={sampleMovements} />
        </div>

      </main>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55))",
  display: "flex", flexDirection: "column", alignItems: "center"
};
const mainStyle   = { width: "100%", maxWidth: "1180px", padding: "40px 20px" };
const formWrapperStyle = {
  background: "rgba(255,255,255,0.96)", borderRadius: "20px",
  padding: "35px 40px", marginTop: "30px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.18)"
};
const backBtnStyle = {
  marginTop: "16px", background: "none", border: "1px solid #cbd5e1",
  borderRadius: "8px", padding: "8px 18px", cursor: "pointer",
  color: "#64748b", fontSize: "14px"
};