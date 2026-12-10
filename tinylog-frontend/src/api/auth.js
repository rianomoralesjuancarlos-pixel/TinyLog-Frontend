// Servicio encargado de gestionar la autenticación.
// Prepara las credenciales antes de enviarlas a la capa API.

export const loginRequest = async (credenciales) => {
    const API_URL = "http://127.0.0.1:8080/auth/login";

    // Construimos el objeto según el DTO del backend.
    const payload = {
        username: (credenciales.email || credenciales.username || "").trim(),
        password: credenciales.password
    };

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new Error(data?.message || data?.mensaje || "Correo o contraseña incorrectos");
    }

    return data;
};