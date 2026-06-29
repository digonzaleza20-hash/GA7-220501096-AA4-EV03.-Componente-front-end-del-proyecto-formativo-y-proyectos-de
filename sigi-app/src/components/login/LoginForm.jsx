// Formulario principal de inicio de sesión
// Maneja el estado local de email y contraseña

import { useState } from "react";
import InputField from "../shared/InputField";
import Button from "../shared/Button";

export default function LoginForm({ onLogin }) {
  // Estado local para los campos del formulario
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");

  // Función que recoge los datos y los envía al componente padre (o a la API)
  const handleSubmit = () => {
    if (email && password) onLogin({ email, password });
  };

  return (
    <div style={cardStyle}>
      <div style={{ fontSize:"28px", fontWeight:700, marginBottom:"10px" }}>SIGI - Inventory Software</div>
      <h1 style={{ fontSize:"24px", marginBottom:"8px" }}>Iniciar Sesión</h1>
      <p style={{ color:"#64748b", fontSize:"14px", marginBottom:"25px" }}>
        Ingresa tus credenciales para continuar
      </p>

      <InputField label="Email"    icon="✉️" type="email"    value={email}    onChange={e => setEmail(e.target.value)}    placeholder="tu@email.com" />
      <InputField label="Password" icon="👤" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />

      <Button label="Iniciar Sesión" onClick={handleSubmit} />
    </div>
  );
}

const cardStyle = {
  background:"rgba(255,255,255,0.95)", borderRadius:"20px", padding:"40px 35px",
  width:"380px", boxShadow:"0 20px 40px rgba(0,0,0,0.2)"
};