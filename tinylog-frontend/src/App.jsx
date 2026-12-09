import { Route, Routes } from "react-router-dom";
import "./App.css";

// ======================================================
// PÁGINAS PÚBLICAS
// ======================================================

import Home from "./Home";
import LoginPage from "./paginas/LoginPage";
import RegistroUser from "./paginas/RegistroUser";

// ======================================================
// COMPONENTE DE PROTECCIÓN DE RUTAS
// ======================================================

import ProtectedRoute from "./routes/ProtectedRoute";

// ======================================================
// MÓDULOS DE LA APLICACIÓN
// ======================================================

import direcDashboard from "./paginas/directivo/indexAdmin";
import acudiDashboard from "./paginas/acudiente/index.Cliente";
import docenDashboard from "./paginas/docente/index.Docente";

function App() {
  return (
    <Routes>
      {/* ==============================================
          RUTAS PÚBLICAS
          No requieren autenticación.
          ============================================== */}

      <Route path="/" element={<Home />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/registro" element={<RegistroUser />} />

      {/* ==============================================
          MÓDULO ADMINISTRADOR
          Requiere el rol ROLE_ADMIN.
          ============================================== */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute role="ROLE_DIRECTIVO">
            <direcDashboard />
          </ProtectedRoute>
        }
      />

      {/* ==============================================
          MÓDULO CLIENTE
          Requiere el rol ROLE_CLIENTE.
          ============================================== */}

      <Route
        path="/cliente"
        element={
          <ProtectedRoute role="ROLE_ACUDIENTE">
            <acudiDashboard />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/docente"
        element={
          <ProtectedRoute role="ROLE_DOCENTE">
            <docenDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
    
  );
}

export default App;
