import { useEffect, useState } from "react";
import { CalendarDays, Clock3, Search, X } from "lucide-react";

const EVENTOS_INICIALES = [
  {
    id: 1,
    titulo: "Bienvenida año escolar",
    fecha: "2026-02-02",
    tipo: "Actividad Escolar",
    descripcion: "Jornada de integración para niños y familias.",
  },
  {
    id: 2,
    titulo: "Entrega de informes trimestrales",
    fecha: "2026-04-17",
    tipo: "Reunión Acudientes",
    descripcion: "Encuentro con acudientes por nivel.",
  },
];

const fechaCorta = (fecha) => {
  const parsed = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return { dia: "—", mes: "" };

  return {
    dia: new Intl.DateTimeFormat("es-CO", { day: "2-digit" }).format(parsed),
    mes: new Intl.DateTimeFormat("es-CO", { month: "short" })
      .format(parsed)
      .replace(".", ""),
  };
};

const fechaCompleta = (fecha) => {
  const parsed = new Date(`${fecha}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return fecha;

  return new Intl.DateTimeFormat("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
};

const normalizar = (valor = "") =>
  String(valor)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export default function CalendarioAcudiente() {
  const [eventos, setEventos] = useState(EVENTOS_INICIALES);
  const [filtro, setFiltro] = useState("");

  useEffect(() => {
    // Si más adelante expones un GET de calendario en el backend,
    // aquí puedes cargarlo con fetch y el token de sessionStorage,
    // conservando EVENTOS_INICIALES como respaldo si falla.
    setEventos(EVENTOS_INICIALES);
  }, []);

  const consulta = normalizar(filtro.trim());
  const eventosFiltrados = eventos.filter((evento) =>
    normalizar(`${evento.titulo} ${evento.tipo} ${evento.descripcion} ${evento.fecha}`).includes(
      consulta
    )
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <CalendarDays size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Consulta familiar
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Calendario escolar
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              {eventos.length} actividades y fechas programadas (solo lectura)
            </p>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-slate-500" aria-live="polite">
          Mostrando <span className="font-bold text-slate-800">{eventosFiltrados.length}</span>{" "}
          {eventosFiltrados.length === 1 ? "evento" : "eventos"}
        </p>

        <label className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 transition focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100 sm:max-w-sm">
          <Search size={16} className="shrink-0 text-slate-400" />
          <input
            type="search"
            aria-label="Buscar evento en el calendario"
            placeholder="Buscar actividad o fecha..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          {filtro && (
            <button
              type="button"
              onClick={() => setFiltro("")}
              aria-label="Limpiar búsqueda"
              className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
            >
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      <div className="space-y-3 p-4 sm:p-6">
        {eventosFiltrados.length > 0 ? (
          eventosFiltrados.map((evento) => {
            const fecha = fechaCorta(evento.fecha);
            return (
              <article
                key={evento.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-center gap-4 sm:w-44 sm:shrink-0">
                  <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100">
                    <span className="text-xl font-extrabold leading-none">{fecha.dia}</span>
                    <span className="mt-1 text-[10px] font-bold uppercase tracking-wide">
                      {fecha.mes}
                    </span>
                  </div>
                  <div className="sm:hidden">
                    <p className="text-xs font-semibold capitalize text-slate-500">
                      {fechaCompleta(evento.fecha)}
                    </p>
                    <span className="mt-1 inline-flex rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                      {evento.tipo}
                    </span>
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-slate-900">{evento.titulo}</h3>
                  <p className="mt-1 hidden text-sm capitalize text-slate-500 sm:block">
                    {fechaCompleta(evento.fecha)}
                  </p>
                  {evento.descripcion && (
                    <p className="mt-2 text-sm leading-5 text-slate-600">{evento.descripcion}</p>
                  )}
                </div>

                <div className="hidden shrink-0 sm:block">
                  <span className="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                    {evento.tipo}
                  </span>
                </div>
              </article>
            );
          })
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-14 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Clock3 size={21} />
            </span>
            <p className="mt-4 font-semibold text-slate-800">No hay eventos para mostrar</p>
            <p className="mt-1 text-sm text-slate-500">
              Intenta con otro término o limpia el filtro.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}