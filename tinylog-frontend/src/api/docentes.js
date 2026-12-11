import { pedir } from "./peticiones";

export const listarDocentes = () => pedir("/api/docentes");