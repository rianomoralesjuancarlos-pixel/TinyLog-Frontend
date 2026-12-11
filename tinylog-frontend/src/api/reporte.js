import { pedir } from "./peticiones";

export const listarReportes = () => pedir("/api/reportes");
export const generarReporte = (datos) => pedir("/api/reportes", { metodo: "POST", cuerpo: datos });
export const eliminarReporte = (id) => pedir(`/api/reportes/${id}`, { metodo: "DELETE" });