import { pedir } from "./peticiones";

export const listarEventos = () => pedir("/api/calendario");
export const crearEvento = (datos) => pedir("/api/calendario", { metodo: "POST", cuerpo: datos });
export const actualizarEvento = (id, datos) => pedir(`/api/calendario/${id}`, { metodo: "PUT", cuerpo: datos });
export const eliminarEvento = (id) => pedir(`/api/calendario/${id}`, { metodo: "DELETE" });