import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import { listarEventos } from "../../../api/calendario";

export default function CalendarioDocente() {
  const [eventos, setEventos] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    listarEventos().then(setEventos).catch((err) => setError(err.message));
  }, []);

  return (
    <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-3"><span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><CalendarDays size={21} /></span><div><h2 className="text-xl font-bold text-slate-900">Calendario institucional</h2><p className="text-sm text-slate-500">Eventos creados por el directivo</p></div></div>
      {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {eventos.length === 0 ? <p className="py-10 text-center text-sm text-slate-500">No hay eventos programados.</p> : (
        <div className="space-y-3">{eventos.map((evento) => (
          <article key={evento.id} className="rounded-2xl border border-slate-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-slate-900">{evento.titulo}</h3><span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">{evento.tipo}</span></div>
            {evento.descripcion && <p className="mt-2 text-sm text-slate-600">{evento.descripcion}</p>}
            <p className="mt-2 text-xs font-medium text-slate-500">{String(evento.fechaInicio || "").slice(0, 10)} → {String(evento.fechaFin || "").slice(0, 10)}</p>
          </article>
        ))}</div>
      )}
    </section>
  );
}
