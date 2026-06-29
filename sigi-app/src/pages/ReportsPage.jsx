// Página del módulo de reportes
// Permite filtrar y generar reportes, y ver el historial

import { useState } from "react";
import Header from "../components/shared/Header";
import ReportFilters from "../components/reports/ReportFilters";
import ReportHistoryTable from "../components/reports/ReportHistoryTable";
import ExportButton from "../components/reports/ExportButton";

export default function ReportsPage() {
  const [activeFilters, setActiveFilters] = useState(null);

  // Historial de reportes de ejemplo
  const sampleReports = [
    { date: "2025-06-01", type: "PDF",   user: "Didier Aguirre", filters: "Bodega A — Mayo 2025" },
    { date: "2025-05-20", type: "Excel", user: "Didier Aguirre", filters: "Todos — Abril 2025"   },
    { date: "2025-05-10", type: "PDF",   user: "Didier Aguirre", filters: "Electrónico — Q1 2025" },
  ];

  // Cuando el usuario aplica filtros, los guarda en el estado
  const handleFilter = (filters) => {
    setActiveFilters(filters);
    console.log("Filtros aplicados:", filters);
  };

  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>

        {/* Panel superior: filtros + botones de exportación */}
        <div style={panelStyle}>
          <ReportFilters onFilter={handleFilter} />

          {/* Botones de exportación — solo activos si hay filtros aplicados */}
          {activeFilters && (
            <div style={{ marginTop: "24px", display: "flex", gap: "12px" }}>
              <ExportButton format="PDF"   onExport={() => console.log("Exportando PDF...")}   />
              <ExportButton format="Excel" onExport={() => console.log("Exportando Excel...")} />
            </div>
          )}
        </div>

        {/* Panel inferior: historial de reportes generados */}
        <div style={panelStyle}>
          <h2 style={{ marginBottom: "20px", fontSize: "20px", fontWeight: 700 }}>
            Historial de Reportes
          </h2>
          <ReportHistoryTable reports={sampleReports} />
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
const mainStyle = { width: "100%", maxWidth: "1180px", padding: "40px 20px" };
const panelStyle = {
  background: "rgba(255,255,255,0.96)", borderRadius: "20px",
  padding: "35px 40px", marginBottom: "30px",
  boxShadow: "0 20px 50px rgba(0,0,0,0.18)"
};