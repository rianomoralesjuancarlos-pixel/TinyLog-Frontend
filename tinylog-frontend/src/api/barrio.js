const URL = "http://localhost:8080/api/barrio";

export const getBarrios = async (codigo, nombre) => {
    const response = await fetch(
        `${URL}/ciudad/${codigo}`,
        { nombre }
    );

    if (!response.ok) {
    throw new Error("Error al obtener los barrios");
    }

    return await response.json();
};