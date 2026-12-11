const BASE_URL = "http://localhost:8080/api/justificaciones";

function obtenerToken() {
  try {
    const raw = sessionStorage.getItem("user");
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed?.token ?? sessionStorage.getItem("token") ?? null;
  } catch {
    return null;
  }
}

export function normalizarJustificacion(item = {}) {
  return {
    id: item.id ?? null,
    fechaAusencia: item.fechaAusencia ?? "",
    motivo: item.motivo ?? "",
    descripcion: item.descripcion ?? "",
    estado: item.estado ?? "PENDIENTE",
    fechaCreacion: item.fechaCreacion ?? null,
    fechaRevision: item.fechaRevision ?? null,
    acudienteId: item.acudienteId ?? null,
    nombreAcudiente: item.nombreAcudiente ?? "",
    estudianteId: item.estudianteId ?? null,
    nombreEstudiante: item.nombreEstudiante ?? "",
    docenteId: item.docenteId ?? null,
    nombreDocente: item.nombreDocente ?? "",
  };
}

async function peticion(url, opciones = {}) {
  const token = obtenerToken();
  let response;
  try {
    response = await fetch(url, {
      ...opciones,
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(opciones.headers || {}),
      },
    });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error("No hay conexión con el servidor. ¿Está encendido Spring Boot?");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const detalleValidacion = Array.isArray(data?.errors)
      ? data.errors.map((e) => e.defaultMessage || e.message).filter(Boolean).join(" · ")
      : "";
    throw new Error(
      detalleValidacion ||
        data?.message ||
        data?.mensaje ||
        data?.error ||
        `Error en justificaciones (${response.status})`
    );
  }

  return data;
}

const comoLista = (data) =>
  (Array.isArray(data) ? data : data?.content ?? []).map(normalizarJustificacion);

export async function getJustificaciones({ signal } = {}) {
  return comoLista(await peticion(BASE_URL, { method: "GET", signal }));
}

export async function getJustificacionPorId(id, { signal } = {}) {
  const data = await peticion(`${BASE_URL}/${id}`, { method: "GET", signal });
  return normalizarJustificacion(data);
}

export async function getJustificacionesPorAcudiente(acudienteId, { signal } = {}) {
  return comoLista(
    await peticion(`${BASE_URL}/acudiente/${acudienteId}`, { method: "GET", signal })
  );
}

export async function getJustificacionesPorDocente(docenteId, { signal } = {}) {
  return comoLista(
    await peticion(`${BASE_URL}/docente/${docenteId}`, { method: "GET", signal })
  );
}

export async function crearJustificacion(payload) {
  const body = {
    acudienteId: Number(payload.acudienteId),
    estudianteId: payload.estudianteId ? Number(payload.estudianteId) : null,
    docenteId: payload.docenteId ? Number(payload.docenteId) : null,
    curso: String(payload.curso || "").trim(),
    fechaAusencia: payload.fechaAusencia,
    motivo: String(payload.motivo || "").trim(),
    descripcion: String(payload.descripcion || "").trim(),
  };

  const data = await peticion(BASE_URL, {
    method: "POST",
    body: JSON.stringify(body),
  });
  return normalizarJustificacion(data);
}

export async function aprobarJustificacion({ id, docenteId }) {
  const body = {
    id: Number(id),
    docenteId: Number(docenteId),
  };

  const data = await peticion(`${BASE_URL}/aprobar`, {
    method: "PUT",
    body: JSON.stringify(body),
  });
  return normalizarJustificacion(data);
}