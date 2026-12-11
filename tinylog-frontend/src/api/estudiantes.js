import { pedir } from "./peticiones";

export const listarEstudiantes = () => pedir("/api/estudiantes");
export const crearEstudiante = (datos) => pedir("/api/estudiantes", { metodo: "POST", cuerpo: datos });
export const actualizarEstudiante = (id, datos) => pedir(`/api/estudiantes/${id}`, { metodo: "PUT", cuerpo: datos });
export const eliminarEstudiante = (id) => pedir(`/api/estudiantes/${id}`, { metodo: "DELETE" });