import { pedir } from "./peticiones";

export const listarRegistros = () => pedir("/api/registro-datos");
export const crearRegistro = (datos) => pedir("/api/registro-datos", { metodo: "POST", cuerpo: datos });
export const actualizarRegistro = (id, datos) => pedir(`/api/registro-datos/${id}`, { metodo: "PUT", cuerpo: datos });
export const eliminarRegistro = (id) => pedir(`/api/registro-datos/${id}`, { metodo: "DELETE" });