// Botón reutilizable con dos variantes visuales
// variant="primary" → azul  |  variant="danger" → rojo

export default function Button({ label, onClick, variant = "primary", disabled = false }) {
  // Selecciona el color de fondo según la variante recibida
  const bg = variant === "danger"
    ? "linear-gradient(135deg,#ef4444,#f87171)"
    : "linear-gradient(135deg,#2563eb,#3b82f6)";

  return (
    <button onClick={onClick} disabled={disabled}
      style={{ background: bg, color:"white", border:"none",
        padding:"14px 0", width:"100%", borderRadius:"12px",
        fontSize:"16px", fontWeight:600, cursor: disabled ? "not-allowed" : "pointer" }}>
      {label}
    </button>
  );
}