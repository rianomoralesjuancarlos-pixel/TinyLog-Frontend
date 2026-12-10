import { useState } from "react";

const ESTUDIANTES_INICIALES = [
  {
    id: 1,
    nombre: "Mateo Riaño",
    documento: "RC-1092837465",
    grado: "Párvulos",
    acudiente: "Andrea Morales",
    estado: "Activo",
  },
  {
    id: 2,
    nombre: "Sofía Gómez",
    documento: "RC-1084756392",
    grado: "Prejardín",
    acudiente: "Laura Gómez",
    estado: "Activo",
  },
  {
    id: 3,
    nombre: "Samuel Torres",
    documento: "RC-1073645281",
    grado: "Jardín",
    acudiente: "Ana Torres",
    estado: "Activo",
  },
];

export function useEstudiantes() {
  const [estudiantes, setEstudiantes] = useState(ESTUDIANTES_INICIALES);
  const [busqueda, setBusqueda] = useState("");

  const estudiantesFiltrados = estudiantes.filter((est) =>
    `${est.nombre} ${est.grado} ${est.acudiente}`
      .toLowerCase()
      .includes(busqueda.toLowerCase())
  );

  const guardarEstudiante = (datos) => {
    if (datos.id) {
      setEstudiantes((prev) =>
        prev.map((item) => (item.id === datos.id ? { ...item, ...datos } : item))
      );
    } else {
      const nuevo = {
        ...datos,
        id: Date.now(),
        estado: datos.estado || "Activo",
      };
      setEstudiantes((prev) => [...prev, nuevo]);
    }
  };

  const eliminarEstudiante = (id) => {
    setEstudiantes((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    estudiantes: estudiantesFiltrados,
    busqueda,
    setBusqueda,
    guardarEstudiante,
    eliminarEstudiante,
  };
}