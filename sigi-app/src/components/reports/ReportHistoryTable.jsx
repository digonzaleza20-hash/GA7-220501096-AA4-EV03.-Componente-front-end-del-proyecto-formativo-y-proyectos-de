// Tabla con el historial de reportes generados previamente
// reports: arreglo de objetos con date, type, user, filters

export default function ReportHistoryTable({ reports = [] }) {
  const headers = ["Fecha", "Tipo", "Generado por", "Filtros aplicados", "Acción"];

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "15px" }}>
        <thead>
          <tr style={{ background: "#f1f5f9" }}>
            {headers.map(h => (
              <th key={h} style={thStyle}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {reports.length === 0
            ? (
              <tr>
                <td colSpan={5} style={{ padding: "24px", textAlign: "center", color: "#94a3b8" }}>
                  No hay reportes generados aún
                </td>
              </tr>
            )
            : reports.map((r, i) => (
              <tr key={i} style={{ borderBottom: "1px solid #e2e8f0" }}>
                <td style={tdStyle}>{r.date}</td>

                {/* Badge de color según el tipo de reporte */}
                <td style={tdStyle}>
                  <span style={{
                    background: r.type === "PDF" ? "#fee2e2" : "#dcfce7",
                    color:      r.type === "PDF" ? "#991b1b" : "#166534",
                    padding: "3px 10px", borderRadius: "20px", fontSize: "13px", fontWeight: 600
                  }}>
                    {r.type}
                  </span>
                </td>

                <td style={tdStyle}>{r.user}</td>
                <td style={tdStyle}>{r.filters}</td>

                {/* Botón para volver a descargar el reporte */}
                <td style={tdStyle}>
                  <button style={downloadBtnStyle} onClick={() => console.log("Descargando:", r)}>
                    ⬇ Descargar
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
}

const thStyle = { padding: "12px 16px", textAlign: "left", fontWeight: 600, color: "#374151" };
const tdStyle = { padding: "12px 16px" };
const downloadBtnStyle = {
  background: "none", border: "1px solid #cbd5e1", borderRadius: "8px",
  padding: "6px 14px", cursor: "pointer", fontSize: "13px", color: "#2563eb"
};