import {login} from "../api/auth";

// Servicio encargado de gestionar la autenticación.
// Prepara las credenciales antes de enviarlas a la capa API.

export const loginUsuario = async (credenciales) => {

    // Construimos el objeto según el DTO del backend.
    const payload = {
        username: credenciales.username.trim(),
        password: credenciales.password
    };

    // Delegamos la petición HTTP a la capa API.
    // Retornamos la respuesta para que LoginPage pueda
    // entregarla posteriormente al contexto de autenticación.
    return await login(payload);

};