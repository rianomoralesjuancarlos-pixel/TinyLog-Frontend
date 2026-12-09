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
    // Construimos el objeto del usuario autenticado.
    // Conservamos los nombres de los atributos retornados
    // por nuestro backend de Spring Boot.

    const usuario = {
      id: data.id,
      user: data.user,
      nombreCompleto: data.nombreCompleto,
      roles: data.roles ?? [],
      token: data.token,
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
  // tiene asignado un determinado rol.

  const tieneRol = (rol) => {
    return user?.roles?.includes(rol) ?? false;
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