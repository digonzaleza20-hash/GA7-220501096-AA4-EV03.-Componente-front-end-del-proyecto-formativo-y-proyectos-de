// Tabla de usuarios con botones de editar y eliminar

export default function UserTable({ users = [], onEdit, onDelete }) {
  const headers = ["Nombre", "Email", "Contraseña", "Rol", "Acciones"];

  const roleBadgeStyle = (role) => {
    const colors = {
      "Administrador": { bg:"#ede9fe", color:"#5b21b6" },
      "Operador":      { bg:"#dbeafe", color:"#1e40af" },
      "Viewer":        { bg:"#f1f5f9", color:"#475569" },
    };
    return colors[role] || { bg:"#f1f5f9", color:"#475569" };
  };

  return (
    <div style={{ overflowX:"auto" }}>
      <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"15px" }}>
        <thead>
          <tr style={{ background:"#f1f5f9" }}>
            {headers.map(h => <th key={h} style={thStyle}>{h}</th>)}
          </tr>
        </thead>
        <tbody>
          {users.length === 0
            ? <tr><td colSpan={5} style={{ padding:"24px", textAlign:"center", color:"#94a3b8" }}>No hay usuarios registrados</td></tr>
            : users.map(u => {
              const badge = roleBadgeStyle(u.role);
              return (
                <tr key={u.id} style={{ borderBottom:"1px solid #e2e8f0" }}>
                  <td style={tdStyle}>{u.name}</td>
                  <td style={tdStyle}>{u.email}</td>
                  {/* Contraseña enmascarada por seguridad */}
                  <td style={tdStyle}>
                    <span style={{ letterSpacing:"3px", color:"#94a3b8" }}>••••••••</span>
                  </td>
                  <td style={tdStyle}>
                    <span style={{ background:badge.bg, color:badge.color, padding:"3px 12px", borderRadius:"20px", fontSize:"13px", fontWeight:600 }}>
                      {u.role}
                    </span>
                  </td>
                  <td style={{ ...tdStyle, display:"flex", gap:"8px" }}>
                    <button style={editBtnStyle}   onClick={() => onEdit(u)}>✏️ Editar</button>
                    <button style={deleteBtnStyle} onClick={() => onDelete(u)}>🗑️ Eliminar</button>
                  </td>
                </tr>
              );
            })
          }
        </tbody>
      </table>
    </div>
  );
}

const thStyle        = { padding:"12px 16px", textAlign:"left", fontWeight:600, color:"#374151" };
const tdStyle        = { padding:"12px 16px" };
const editBtnStyle   = { background:"none", border:"1px solid #cbd5e1", borderRadius:"8px", padding:"6px 14px", cursor:"pointer", fontSize:"13px", color:"#2563eb" };
const deleteBtnStyle = { background:"none", border:"1px solid #fca5a5", borderRadius:"8px", padding:"6px 14px", cursor:"pointer", fontSize:"13px", color:"#ef4444" };