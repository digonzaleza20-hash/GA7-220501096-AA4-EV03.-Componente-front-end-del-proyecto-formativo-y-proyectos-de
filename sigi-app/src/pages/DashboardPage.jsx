// Página principal tras el login
// Muestra el header y la grilla de módulos disponibles

import Header from "../components/shared/Header";
import ModuleGrid from "../components/dashboard/ModuleGrid";

export default function DashboardPage() {
  return (
    <div style={pageStyle}>
      <Header />
      <main style={mainStyle}>
        <ModuleGrid />
      </main>
    </div>
  );
}

const pageStyle = {
  minHeight: "100vh",
  background: "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55))",
  display: "flex", flexDirection: "column", alignItems: "center"
};

const mainStyle = {
  width: "100%", maxWidth: "1100px", padding: "40px 20px"
};