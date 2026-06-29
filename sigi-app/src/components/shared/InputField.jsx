// Campo de entrada genérico con etiqueta e ícono
// Usado en LoginForm y en cualquier formulario del sistema

export default function InputField({ label, icon, type = "text", value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom:"20px" }}>
      {/* Etiqueta con ícono opcional */}
      <label style={{ display:"block", fontSize:"14px", color:"#475569", marginBottom:"6px" }}>
        {icon && <span style={{ marginRight:"6px" }}>{icon}</span>}
        <strong>{label}</strong>
      </label>

      {/* Input controlado: el valor viene del estado del componente padre */}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{ width:"100%", padding:"14px 16px", border:"1px solid #cbd5e1",
          borderRadius:"10px", fontSize:"16px", background:"white" }}
      />
    </div>
  );
}