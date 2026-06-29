// Tabla que muestra el historial de movimientos de inventario
// movements: arreglo de objetos con date, product, type, quantity, location

export default function MovementsTable({ movements = [] }) {
  const headers = ["Fecha", "Producto", "Tipo", "Cantidad", "Ubicación"];

  return (
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"15px" }}>
        <thead>
          <tr style={{ background:"#f1f5f9" }}>
            {headers.map(h => (
              <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontWeight:600 }}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Si no hay datos muestra una fila de aviso */}
          {movements.length === 0
            ? <tr><td colSpan={5} style={{ padding:"24px", textAlign:"center", color:"#94a3b8" }}>Sin movimientos registrados</td></tr>
            : movements.map((m, i) => (
              <tr key={i} style={{ borderBottom:"1px solid #e2e8f0" }}>
                <td style={td}>{m.date}</td>
                <td style={td}>{m.product}</td>
                <td style={td}>{m.type}</td>
                <td style={td}>{m.quantity}</td>
                <td style={td}>{m.location}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

const td = { padding:"12px 16px" };