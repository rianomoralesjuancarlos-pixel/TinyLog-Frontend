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
    </Routes>
    
  );
}

export default App;
