import { ClipboardCheck, Clock3, CheckCircle2, XCircle } from "lucide-react";

const REGISTROS_ASISTENCIA = [
  {
    id: 1,
    fecha: "2026-12-08",
    estudiante: "Mateo Riaño",
    estado: "Presente",
    observacion: "Ingreso puntual a jornada de la mañana.",
  },
  {
    id: 2,
    fecha: "2026-12-09",
    estudiante: "Mateo Riaño",
    estado: "Retardo",
    observacion: "Llegó 15 minutos tarde por tráfico.",
  },
  {
    id: 3,
    fecha: "2026-12-10",
    estudiante: "Mateo Riaño",
    estado: "Ausente",
    observacion: "Ausencia reportada para justificación.",
  },
];

function BadgeEstado({ estado }) {
  const norm = String(estado || "").toLowerCase();

  if (norm === "presente") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
        <CheckCircle2 size={13} /> Presente
      </span>
    );
  }

  if (norm === "retardo") {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-800">
        <Clock3 size={13} /> Retardo
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-800">
      <XCircle size={13} /> {estado || "Ausente"}
    </span>
  );
}

export default function AsistenciaAcudiente() {
  const total = REGISTROS_ASISTENCIA.length;
  const presentes = REGISTROS_ASISTENCIA.filter(
    (r) => String(r.estado).toLowerCase() === "presente"
  ).length;
  const ausencias = REGISTROS_ASISTENCIA.filter(
    (r) => String(r.estado).toLowerCase() === "ausente"
  ).length;
  const porcentaje = total > 0 ? Math.round((presentes / total) * 100) : 0;

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex items-center gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
          <ClipboardCheck size={23} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
            Registro diario
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
            Asistencia del estudiante
          </h2>
          <p className="mt-1 text-sm text-emerald-100/75">
            Consulta el historial de asistencia (solo lectura)
          </p>
        </div>
      </header>

      <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-3 sm:p-5">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <p className="text-xl font-bold text-emerald-800">{porcentaje}%</p>
          <p className="mt-1 text-xs font-medium text-slate-500">Asistencia efectiva</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <p className="text-xl font-bold text-slate-900">{presentes}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">Días presentes</p>
        </div>
        <div className="rounded-2xl border border-slate-200/80 bg-white p-4">
          <p className="text-xl font-bold text-rose-700">{ausencias}</p>
          <p className="mt-1 text-xs font-medium text-slate-500">Inasistencias</p>
        </div>
      </div>

      <div className="overflow-x-auto p-5 sm:p-6">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
              <th scope="col" className="px-4 py-3 font-semibold">Fecha</th>
              <th scope="col" className="px-4 py-3 font-semibold">Estudiante</th>
              <th scope="col" className="px-4 py-3 font-semibold">Estado</th>
              <th scope="col" className="px-4 py-3 font-semibold">Observación</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {REGISTROS_ASISTENCIA.map((fila) => (
              <tr key={fila.id} className="transition-colors hover:bg-emerald-50/40">
                <td className="px-4 py-3.5 font-medium text-slate-700">{fila.fecha}</td>
                <td className="px-4 py-3.5 font-semibold text-slate-900">{fila.estudiante}</td>
                <td className="px-4 py-3.5">
                  <BadgeEstado estado={fila.estado} />
                </td>
                <td className="px-4 py-3.5 text-slate-600">{fila.observacion}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}