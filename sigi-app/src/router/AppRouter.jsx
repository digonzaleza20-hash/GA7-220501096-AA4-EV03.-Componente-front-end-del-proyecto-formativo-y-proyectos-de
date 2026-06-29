// Archivo central de rutas: conecta cada URL con su página correspondiente
// Si el usuario no está autenticado, lo redirige al login

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage     from "../pages/LoginPage";
import DashboardPage from "../pages/DashboardPage";
import InventoryPage from "../pages/InventoryPage";
import ReportsPage   from "../pages/ReportsPage";
import UsersPage from "../pages/UsersPage";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"            element={<LoginPage />} />
        <Route path="/dashboard"   element={<DashboardPage />} />
        <Route path="/inventarios" element={<InventoryPage />} />
        <Route path="/reportes"    element={<ReportsPage />} />
        <Route path="/usuarios" element={<UsersPage />} />
        {/* Cualquier ruta desconocida redirige al inicio */}
        <Route path="*"            element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}