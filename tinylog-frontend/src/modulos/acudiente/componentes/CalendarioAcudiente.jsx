import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Search } from "lucide-react";
import { listarEventos } from "../../../api/calendario";

const normalizar = (valor = "") =>
  String(valor).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function CalendarioAcudiente() {
  const [eventos, setEventos] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    listarEventos()
      .then(setEventos)
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, []);

  const consulta = normalizar(filtro.trim());
  const filtrados = eventos.filter((evento) =>
    normalizar(`${evento.titulo} ${evento.tipo} ${evento.descripcion}`).includes(consulta)
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex items-center gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
        <span className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10"><CalendarDays size={23} /></span>
        <div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Consulta familiar</p><h2 className="mt-1 text-xl font-bold">Calendario escolar</h2></div>
      </header>
      <div className="border-b border-slate-100 px-5 py-4 sm:px-6">
        <label className="flex max-w-sm items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"><Search size={16} className="text-slate-400" /><input type="search" value={filtro} onChange={(event) => setFiltro(event.target.value)} placeholder="Buscar actividad..." className="min-w-0 flex-1 bg-transparent text-sm outline-none" /></label>
      </div>
      <div className="space-y-3 p-4 sm:p-6">
        {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {cargando ? <p className="py-10 text-center text-sm text-slate-500">Cargando calendario…</p> : filtrados.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-14 text-center"><Clock3 className="mx-auto text-emerald-700" /><p className="mt-3 font-semibold text-slate-800">No hay eventos para mostrar</p></div>
        ) : filtrados.map((evento) => (
          <article key={evento.id} className="rounded-2xl border border-slate-200 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-slate-900">{evento.titulo}</h3><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800">{evento.tipo}</span></div>
            {evento.descripcion && <p className="mt-2 text-sm text-slate-600">{evento.descripcion}</p>}
            <p className="mt-2 text-xs font-medium text-slate-500">{String(evento.fechaInicio || "").slice(0, 10)} → {String(evento.fechaFin || "").slice(0, 10)}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
