import { pedir } from "./peticiones";

export const listarAcudientes = () => pedir("/api/acudientes");