import { createContext, useContext, useState } from "react";

// ======================================================
// CREACIÓN DEL CONTEXTO DE AUTENTICACIÓN
// ======================================================

// Permite compartir la información del usuario autenticado
// entre los diferentes componentes de la aplicación.

export const AuthContext = createContext(null);

// ======================================================
// PROVEEDOR DEL CONTEXTO
// ======================================================

export const AuthProvider = ({ children }) => {
  // Estado que almacena la información del usuario autenticado.
  // Inicialmente verificamos si existe una sesión almacenada
  // en sessionStorage.

  const [user, setUser] = useState(() => {
    try {
      const usuarioGuardado = sessionStorage.getItem("user");

      return usuarioGuardado ? JSON.parse(usuarioGuardado) : null;
    } catch {
      // Si la información almacenada no es válida,
      // iniciamos sin una sesión activa.

      return null;
    }
  });

  // ======================================================
  // INICIAR SESIÓN
  // ======================================================

  // Recibe la respuesta del backend después de que
  // el usuario ha sido autenticado correctamente.

  const login = (data) => {
    // Normalizamos los roles sin importar si llegan como arreglo (data.roles),
    // como texto único (data.rol) o con el prefijo "ROLE_".
    const rolesDeRespuesta =
      data?.roles ??
      data?.authorities ??
      data?.usuario?.roles ??
      data?.user?.roles;
    const rolesCrudos = Array.isArray(rolesDeRespuesta)
      ? rolesDeRespuesta
      : [data?.rol ?? data?.role ?? data?.usuario?.rol ?? data?.user?.rol].filter(Boolean);

    const rolesNormalizados = rolesCrudos
      .map((r) => {
        const role = typeof r === "string" ? r : r?.authority ?? r?.name ?? r?.rol;
        return String(role ?? "").replace(/^ROLE_/i, "").toUpperCase();
      })
      .filter(Boolean);

    // Construimos el objeto del usuario autenticado.
    // Conservamos los nombres de los atributos retornados
    // por nuestro backend de Spring Boot.

    const usuario = {
      id: data?.id ?? null,
      user: data?.user ?? data?.username ?? data?.email ?? "",
      nombreCompleto: data?.nombreCompleto ?? data?.nombre ?? "",
      roles: rolesNormalizados,
      token: data?.token ?? data?.accessToken ?? null,
    };

    // Almacenamos la información en sessionStorage.
    // Esto permite conservar la sesión al recargar la página.

    sessionStorage.setItem("user", JSON.stringify(usuario));

    // Actualizamos el estado global de autenticación.
    // Este cambio activa el useEffect de LoginPage,
    // encargado de redireccionar según el rol.

    setUser(usuario);
  };

  // ======================================================
  // CERRAR SESIÓN
  // ======================================================

  const logout = () => {
    // Eliminamos la información almacenada de la sesión.

    sessionStorage.removeItem("user");

    // Restablecemos el estado del usuario autenticado.

    setUser(null);
  };

  // ======================================================
  // VERIFICAR ROL DEL USUARIO
  // ======================================================

  // Permite consultar si el usuario autenticado
  // tiene asignado un determinado rol (DIRECTIVO, DOCENTE, ACUDIENTE).

  const tieneRol = (rol) => {
    const rolObjetivo = String(rol).replace(/^ROLE_/i, "").toUpperCase();
    return user?.roles?.includes(rolObjetivo) ?? false;
  };

  // ======================================================
  // INFORMACIÓN COMPARTIDA POR EL CONTEXTO
  // ======================================================

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        tieneRol,
        token: user?.token ?? null,
        isAuthenticated: Boolean(user?.token),
        role: user?.roles?.[0] ?? null,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ======================================================
// HOOK PERSONALIZADO useAuth
// ======================================================

// Facilita el acceso al contexto de autenticación
// desde cualquier componente de la aplicación.

export const useAuth = () => {
  const context = useContext(AuthContext);

  // Verificamos que el componente se encuentre
  // dentro del proveedor AuthProvider.

  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider");
  }

  return context;
};

// Exportación por defecto del proveedor.

export default AuthProvider;