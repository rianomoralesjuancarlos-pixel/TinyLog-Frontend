const URL = "http://localhost:8080/api/ciudad";

function obtenerToken() {
  try {
    const raw = sessionStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed?.token ?? sessionStorage.getItem("token") ?? null;
  } catch {
    return null;
  }
}

export const getCiudades = async ({ signal } = {}) => {
  const token = obtenerToken();

  const response = await fetch(URL, {
    method: "GET",
    signal,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.message || "Error al obtener la ciudad");
  }

  return await response.json();
};