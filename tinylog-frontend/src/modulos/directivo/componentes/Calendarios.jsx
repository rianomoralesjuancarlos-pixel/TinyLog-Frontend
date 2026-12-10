import { useState } from "react";
import { CalendarDays, Clock3, Pencil, Plus, Trash2 } from "lucide-react";
import EventoModal from "../modals/EventoModal";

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
    mes: new Intl.DateTimeFormat("es-CO", { month: "short" }).format(parsed).replace(".", ""),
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

export default function Calendarios() {
  const [eventos, setEventos] = useState(EVENTOS_INICIALES);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [eventoEditar, setEventoEditar] = useState(null);

  const handleSave = (datos) => {
    if (datos.id) {
      setEventos((prev) =>
        prev.map((ev) => (ev.id === datos.id ? { ...ev, ...datos } : ev))
      );
    } else {
      setEventos((prev) => [...prev, { ...datos, id: Date.now() }]);
    }
  };

  const handleDelete = (id) => {
    setEventos((prev) => prev.filter((ev) => ev.id !== id));
  };

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <CalendarDays size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Organización escolar</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Calendario institucional</h2>
            <p className="mt-1 text-sm text-emerald-100/75">{eventos.length} eventos programados</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEventoEditar(null);
            setModalAbierto(true);
          }}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-900 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-emerald-50"
        >
          <Plus size={17} />
          Nuevo evento
        </button>
      </header>

      <div className="space-y-3 p-4 sm:p-6">
        {eventos.length > 0 ? eventos.map((evento) => {
          const fecha = fechaCorta(evento.fecha);
          return (
            <article key={evento.id} className="group flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 hover:bg-emerald-50/20 hover:shadow-md sm:flex-row sm:items-center sm:p-5">
              <div className="flex items-center gap-4 sm:w-44 sm:shrink-0">
                <div className="flex size-14 shrink-0 flex-col items-center justify-center rounded-2xl bg-emerald-50 text-emerald-800 ring-1 ring-emerald-100">
                  <span className="text-xl font-extrabold leading-none">{fecha.dia}</span>
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-wide">{fecha.mes}</span>
                </div>
                <div className="sm:hidden">
                  <p className="text-xs font-semibold capitalize text-slate-500">{fechaCompleta(evento.fecha)}</p>
                  <span className="mt-1 inline-flex rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800">
                    {evento.tipo}
                  </span>
                </div>
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-slate-900">{evento.titulo}</h3>
                <p className="mt-1 hidden text-sm capitalize text-slate-500 sm:block">{fechaCompleta(evento.fecha)}</p>
                {evento.descripcion && <p className="mt-2 text-sm leading-5 text-slate-600">{evento.descripcion}</p>}
              </div>

              <div className="hidden shrink-0 sm:block">
                <span className="inline-flex rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800">
                  {evento.tipo}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-2 border-t border-slate-100 pt-3 sm:border-0 sm:pt-0">
                <button
                  type="button"
                  onClick={() => {
                    setEventoEditar(evento);
                    setModalAbierto(true);
                  }}
                  aria-label={`Editar ${evento.titulo}`}
                  className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                >
                  <Pencil size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(evento.id)}
                  aria-label={`Eliminar ${evento.titulo}`}
                  className="rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </article>
          );
        }) : (
          <div className="rounded-2xl border border-dashed border-slate-300 px-5 py-14 text-center">
            <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Clock3 size={21} />
            </span>
            <p className="mt-4 font-semibold text-slate-800">Aún no hay eventos</p>
            <p className="mt-1 text-sm text-slate-500">Crea el primer evento del calendario institucional.</p>
          </div>
        )}
      </div>

      <EventoModal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        onSave={handleSave}
        eventoEditar={eventoEditar}
      />
    </section>
  );
}
