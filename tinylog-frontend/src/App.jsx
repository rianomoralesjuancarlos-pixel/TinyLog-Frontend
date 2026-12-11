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

import DirecDashboard from "./paginas/directivo/IndexDirec";
import AcudienteDashboard from "./paginas/acudiente/IndexAcudiente";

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
          MÓDULO DIRECTIVO
          Requiere el rol ROLE_DIRECTIVO.
          ============================================== */}

      <Route
        path="/directivo"
        element={
          <ProtectedRoute role="ROLE_DIRECTIVO">
            <DirecDashboard />
          </ProtectedRoute>
        }
      />

      {/* ==============================================
          MÓDULO ACUDIENTE
          Requiere el rol ROLE_ACUDIENTE.
          ============================================== */}

      <Route
        path="/acudiente"
        element={
          <ProtectedRoute role="ROLE_ACUDIENTE">
            <AcudienteDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
    
  );
}

export default App;
