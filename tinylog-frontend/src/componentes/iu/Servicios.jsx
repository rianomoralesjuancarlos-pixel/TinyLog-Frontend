import {
  CalendarDays,
  ClipboardCheck,
  FileChartColumnIncreasing,
  HeartHandshake,
  Stethoscope,
  Users,
} from "lucide-react";

const funciones = [
  {
  icono: ClipboardCheck,
  titulo: "Asistencia diaria",
  descripcion:
    "El docente registra si cada estudiante estuvo presente, ausente o llegó tarde.",
  image:
    "https://es.smartsheet.com/sites/default/files/2025-08/_IC-Monthly-Attendance-Spreadsheet-Template-Track-Daily.png",
  tono:
    "bg-emerald-50 text-emerald-700",
  },
  {
  icono: HeartHandshake,
  titulo: "Justificaciones",
  descripcion:
    "El acudiente justifica una ausencia y el docente la revisa y aprueba.",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXyLp15qT62Snh7_RhStAVHUUjbQBNKMzltB2R3iFlKg&s=10",
  tono:
    "bg-rose-50 text-rose-700",
  },
  {
  icono: CalendarDays,
  titulo: "Calendario escolar",
  descripcion:
    "Eventos y fechas importantes publicados por la dirección.",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvnio-PFqKXUZmaW5gGUMkUAUiqOfUxJtE1cvFt-pWBY7ypVclnKtcH9Q&s=10",
  tono:
    "bg-sky-50 text-sky-700",
  },
  {
  icono: FileChartColumnIncreasing,
  titulo: "Reportes",
  descripcion:
    "Resumen de asistencia por estudiante y por periodo, con porcentaje.",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1-BpKBLdFgOSoPsIB4rePgsFAm6-hQSyG6Gb_etHIy-JJixgVeQ8A7qMf&s=10",
  tono:
    "bg-violet-50 text-violet-700",
  },
  {
  icono: Users,
  titulo: "Estudiantes",
  descripcion:
    "Datos de cada estudiante, su nivel, su salón y su acudiente.",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRi41jRks_LN-apqDZmYY9ymG9h-bn46dX2oEvSLv4aBA&s=10",
  tono:
    "bg-amber-50 text-amber-700",
  },
  {
  icono: Stethoscope,
  titulo: "Registro de datos",
  descripcion:
    "Tipo de sangre, condiciones y teléfono de emergencia.",
  image:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQk8_gw4rdD7chqRJVDRqJHMSo2vpWENl4fcRDdbOL5A&s=10",
  tono:
    "bg-teal-50 text-teal-700"
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Una plataforma, muchas posibilidades</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Todo lo esencial, en un solo lugar</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Todo lo que necesitas para llevar el control de la asistencia escolar.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {funciones.map(({ icono: Icono, titulo, texto, tono }) => (
            <article key={titulo} className="group rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm shadow-slate-900/[0.03] transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/[0.07] sm:p-7">
              <div className={`mb-5 flex size-12 items-center justify-center rounded-2xl ${tono} transition-transform duration-300 group-hover:scale-105`}>
                <Icono size={22} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">{titulo}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}