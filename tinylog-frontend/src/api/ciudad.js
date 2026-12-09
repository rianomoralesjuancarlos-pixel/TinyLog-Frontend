const URL = "http://localhost:8080/api/ciudad";

export const getCiudades = async () => {
    const response = await fetch(URL);

    if (!response.ok) {
        throw new Error("Error al obtener la ciudad");
    }

    return await response.json();
}