import { pedir } from "./peticiones";

export const getJustificacionesPorAcudiente = (idAcudiente, { signal } = {}) =>
  pedir(`/api/justificaciones/acudiente/${encodeURIComponent(idAcudiente)}`, { signal });

export const crearJustificacion = (datos) =>
  pedir("/api/justificaciones", { metodo: "POST", cuerpo: datos });
