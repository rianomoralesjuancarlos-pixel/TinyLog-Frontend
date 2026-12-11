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
    docenteId: item.docenteId ?? null,
    nombreDocente: item.nombreDocente ?? "",
  };
}

async function peticion(url, opciones = {}) {
  const token = obtenerToken();
  const response = await fetch(url, {
    ...opciones,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opciones.headers || {}),
    },
  });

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

export async function getJustificaciones({ signal } = {}) {
  const data = await peticion(BASE_URL, { method: "GET", signal });
  const lista = Array.isArray(data) ? data : data?.content ?? [];
  return lista.map(normalizarJustificacion);
}

export async function getJustificacionPorId(id, { signal } = {}) {
  const data = await peticion(`${BASE_URL}/${id}`, { method: "GET", signal });
  return normalizarJustificacion(data);
}

export async function getJustificacionesPorAcudiente(acudienteId, { signal } = {}) {
  const data = await peticion(`${BASE_URL}/acudiente/${acudienteId}`, {
    method: "GET",
    signal,
  });
  const lista = Array.isArray(data) ? data : data?.content ?? [];
  return lista.map(normalizarJustificacion);
}

export async function crearJustificacion(payload) {
  const body = {
    acudienteId: Number(payload.acudienteId),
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
