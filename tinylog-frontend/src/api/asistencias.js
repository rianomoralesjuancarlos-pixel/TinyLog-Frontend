const API_URL = "http://localhost:8080";

// Envía una petición al backend con el token de la sesión
export async function pedir(ruta, { metodo = "GET", cuerpo } = {}) {
  const sesion = JSON.parse(sessionStorage.getItem("user") ?? "null");

  let response;
  try {
    response = await fetch(`${API_URL}${ruta}`, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
        ...(sesion?.token && { Authorization: `Bearer ${sesion.token}` }),
      },
      body: cuerpo ? JSON.stringify(cuerpo) : undefined,
    });
  } catch {
    throw new Error("No hay conexión con el servidor. ¿Está encendido Spring Boot?");
  }

  // Token vencido: vuelve al login
  if (response.status === 401) {
    sessionStorage.removeItem("user");
    window.location.assign("/login");
    throw new Error("Tu sesión venció. Inicia sesión de nuevo.");
  }

  if (response.status === 204) return null;

  const json = await response.json().catch(() => null);

  if (!response.ok) {
    const porDefecto = {
      400: "Revisa los datos del formulario.",
      403: "No tienes permiso para esta acción.",
    };
    // Spring manda cada campo inválido en json.errors[]
    const detalle = Array.isArray(json?.errors)
      ? json.errors.map((e) => e.defaultMessage || e.message).filter(Boolean).join(" · ")
      : "";
    throw new Error(
      detalle ||
        json?.message ||
        porDefecto[response.status] ||
        `Error ${response.status}. Revisa la consola de Spring Boot.`
    );
  }
  return json;
}

export const registrarAsistencia = (datos) =>
  pedir("/api/asistencias/registrar", {
    metodo: "POST",
    cuerpo: datos,
  });
