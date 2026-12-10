import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

// ======================================================
// PROTECCIÓN DE RUTAS
// ======================================================

// children: componente que se desea renderizar.
// role: rol requerido para acceder al componente.

export default function ProtectedRoute({ children, role }) {
  // Obtenemos el usuario desde el contexto de autenticación.
  const { user } = useAuth();

  // ====================================================
  // VERIFICAR AUTENTICACIÓN
  // ====================================================

  // Si no existe una sesión o un token, redireccionamos
  // al formulario de inicio de sesión.

  if (!user || !user.token) {
    return <Navigate to="/login" replace />;
  }

  // ====================================================
  // VERIFICAR AUTORIZACIÓN
  // ====================================================

  // Spring Boot retorna los roles como un arreglo.
  const roles = Array.isArray(user.roles)
    ? user.roles
    : user.role
      ? [user.role]
      : [];
  const rolesNormalizados = roles.map((userRole) =>
    String(
      typeof userRole === "string"
        ? userRole
        : userRole?.authority ?? userRole?.name ?? userRole?.rol ?? ""
    )
      .replace(/^ROLE_/i, "")
      .toUpperCase()
  );
  const rolRequerido = role
    ? String(role).replace(/^ROLE_/i, "").toUpperCase()
    : null;

  // Verificamos si el usuario tiene el rol requerido
  // para acceder a la ruta solicitada.

  if (rolRequerido && !rolesNormalizados.includes(rolRequerido)) {
    return <Navigate to="/" replace />;
  }

  // ====================================================
  // ACCESO AUTORIZADO
  // ====================================================

  // Si cumple las condiciones anteriores, permitimos
  // renderizar el componente solicitado.

  return children;
}
