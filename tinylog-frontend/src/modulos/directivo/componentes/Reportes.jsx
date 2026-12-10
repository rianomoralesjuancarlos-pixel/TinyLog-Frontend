import { ClipboardCheck, Clock3, FileText, TrendingUp } from "lucide-react";

const RESUMEN_ASISTENCIA = [
  { nivel: "Párvulos", asistencia: "94%", justificaciones: 3, retardos: 2 },
  { nivel: "Prejardín", asistencia: "91%", justificaciones: 5, retardos: 4 },
  { nivel: "Jardín", asistencia: "96%", justificaciones: 2, retardos: 1 },
];

const promedio =
  Math.round(
    RESUMEN_ASISTENCIA.reduce((total, fila) => total + Number.parseInt(fila.asistencia, 10), 0) /
      RESUMEN_ASISTENCIA.length
  ) || 0;
const justificaciones = RESUMEN_ASISTENCIA.reduce((total, fila) => total + fila.justificaciones, 0);
const retardos = RESUMEN_ASISTENCIA.reduce((total, fila) => total + fila.retardos, 0);

function Indicador({ etiqueta, valor, Icono, tono }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.02]">
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tono}`}>
        <Icono size={19} />
      </span>
      <div>
        <p className="text-xl font-bold leading-none text-slate-900">{valor}</p>
        <p className="mt-1.5 text-xs font-medium text-slate-500">{etiqueta}</p>
      </div>
    </div>
  );
}

function Asistencia({ valor }) {
  const porcentaje = Number.parseInt(valor, 10) || 0;

  return (
    <div className="min-w-32">
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="font-bold text-emerald-800">{valor}</span>
        <span className="text-[10px] font-semibold text-slate-400">asistencia</span>
      </div>
      <div
        role="progressbar"
        aria-label={`Asistencia ${valor}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={porcentaje}
        className="h-1.5 overflow-hidden rounded-full bg-slate-100"
      >
        <div className="h-full rounded-full bg-linear-to-r from-emerald-500 to-teal-500" style={{ width: `${porcentaje}%` }} />
      </div>
    </div>
  );
}

export default function Reportes() {
  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex items-center gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
          <FileText size={23} />
        </span>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Seguimiento escolar</p>
          <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Reportes de asistencia</h2>
          <p className="mt-1 text-sm text-emerald-100/75">Resumen por nivel académico</p>
        </div>
      </header>

      <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-3 sm:p-5">
        <Indicador etiqueta="Promedio de asistencia" valor={`${promedio}%`} Icono={TrendingUp} tono="bg-emerald-50 text-emerald-700" />
        <Indicador etiqueta="Justificaciones" valor={justificaciones} Icono={ClipboardCheck} tono="bg-sky-50 text-sky-700" />
        <Indicador etiqueta="Retardos registrados" valor={retardos} Icono={Clock3} tono="bg-amber-50 text-amber-700" />
      </div>

      <div className="hidden overflow-x-auto p-5 sm:block sm:p-6">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
              <th scope="col" className="px-4 py-3 font-semibold">Nivel</th>
              <th scope="col" className="px-4 py-3 font-semibold">Asistencia promedio</th>
              <th scope="col" className="px-4 py-3 font-semibold">Justificaciones</th>
              <th scope="col" className="px-4 py-3 font-semibold">Retardos</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {RESUMEN_ASISTENCIA.map((fila) => (
              <tr key={fila.nivel} className="transition-colors hover:bg-emerald-50/40">
                <td className="px-4 py-4 font-semibold text-slate-800">{fila.nivel}</td>
                <td className="px-4 py-4"><Asistencia valor={fila.asistencia} /></td>
                <td className="px-4 py-4">
                  <span className="inline-flex min-w-9 justify-center rounded-lg bg-sky-50 px-2.5 py-1.5 text-xs font-bold text-sky-800">{fila.justificaciones}</span>
                </td>
                <td className="px-4 py-4">
                  <span className="inline-flex min-w-9 justify-center rounded-lg bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-800">{fila.retardos}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-4 sm:hidden">
        {RESUMEN_ASISTENCIA.map((fila) => (
          <article key={fila.nivel} className="rounded-2xl border border-slate-200 p-4">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">{fila.nivel}</h3>
              <Asistencia valor={fila.asistencia} />
            </div>
            <div className="flex gap-2">
              <span className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800">
                {fila.justificaciones} justificaciones
              </span>
              <span className="rounded-lg bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800">
                {fila.retardos} retardos
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
