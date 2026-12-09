// Catálogos y datos de prueba para TinyLog

export const ROLES_TINYLOG = [
  { value: "directivo", label: "Directivo (Rector)", ruta: "/directivo" },
  { value: "docente", label: "Docente", ruta: "/docente" },
  { value: "acudiente", label: "Acudiente", ruta: "/acudiente" },
];

export const TIPOS_DOCUMENTO = [
  { value: "1", label: "Cédula de ciudadanía" },
  { value: "2", label: "Cédula de extranjería" },
  { value: "3", label: "Tarjeta de identidad" },
  { value: "4", label: "Pasaporte" },
  { value: "5", label: "Registro civil" },
];

export const TIPOS_ACUDIENTE = [
  { value: "1", label: "Madre" },
  { value: "2", label: "Padre" },
  { value: "5", label: "Representante legal" },
];

// Datos mock de respaldo por si necesitas probar las vistas de cada rol sin conexión
export const mockUsuariosPrueba = [
  {
    id: "1",
    nombre: "Carlos Mendoza",
    correo: "rector@liceonany.edu.co",
    rol: "directivo",
  },
  {
    id: "2",
    nombre: "Laura Gómez",
    correo: "docente@liceonany.edu.co",
    rol: "docente",
  },
  {
    id: "3",
    nombre: "Ana Torres",
    correo: "acudiente@gmail.com",
    rol: "acudiente",
  },
];