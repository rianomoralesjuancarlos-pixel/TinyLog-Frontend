import { useCallback, useEffect, useState } from "react";
import { CalendarDays, Plus, Pencil, Trash2 } from "lucide-react";
import {
  actualizarEvento,
  crearEvento,
  eliminarEvento,
  listarEventos,
} from "../../../api/calendario";
import EventoModal from "../modals/EventoModal";

const MESES = ["ENE", "FEB", "MAR", "ABR", "MAY", "JUN", "JUL", "AGO", "SEP", "OCT", "NOV", "DIC"];

// "2026-02-02" -> { dia: "02", mes: "FEB" }  (sin usar Date para evitar desfases de zona horaria)
const partesFecha = (fecha = "") => {
  const [, mes, dia] = fecha.split("-");
  return { dia: dia ?? "--", mes: MESES[Number(mes) - 1] ?? "---" };
};

const colorTipo = (tipo = "") =>
  tipo.toLowerCase().includes("reuni")
    ? "bg-amber-50 text-amber-700"
    : "bg-blue-50 text-blue-700";

// El backend guarda fechaInicio/fechaFin; el formulario trabaja con una sola "fecha".
const aEvento = (e) => ({
  id: e.id,
  titulo: e.titulo,
  tipo: e.tipo,
  descripcion: e.descripcion ?? "",
  fecha: (e.fechaInicio ?? "").slice(0, 10),
});

const aBackend = (d) => ({
  titulo: d.titulo,
  tipo: d.tipo,
  descripcion: d.descripcion?.trim() ? d.descripcion.trim() : null,
  fechaInicio: `${d.fecha}T00:00:00`,
  fechaFin: `${d.fecha}T23:59:00`,
});

export default function Calendarios() {
  const [eventos, setEventos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [eventoEditar, setEventoEditar] = useState(null);

  const cargar = useCallback(async () => {
    try {
      const datos = await listarEventos();
      setEventos(datos.map(aEvento));
      setError("");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }, []);

  useEffect(() => {
    cargar();
  }, [cargar]);

  const handleSave = async (datos) => {
    try {
      await (datos.id
        ? actualizarEvento(datos.id, aBackend(datos))
        : crearEvento(aBackend(datos)));
      setError("");
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (ev) => {
    if (!window.confirm(`¿Eliminar "${ev.titulo}"?`)) return;
    try {
      await eliminarEvento(ev.id);
      setError("");
      await cargar();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <CalendarDays size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Calendario institucional</h3>
            <p className="text-sm text-slate-500">
              {eventos.length} {eventos.length === 1 ? "evento" : "eventos"}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setEventoEditar(null);
            setModalAbierto(true);
          }}
          className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:brightness-110"
        >
          <Plus size={16} />
          Nuevo evento
        </button>
      </div>

      {error && (
        <p role="alert" className="mx-5 mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      <ul className="space-y-3 p-5">
        {eventos.map((ev) => {
          const { dia, mes } = partesFecha(ev.fecha);
          return (
            <li
              key={ev.id}
              className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-4 transition hover:border-blue-200 hover:bg-white hover:shadow-sm"
            >
              <div className="flex w-16 shrink-0 flex-col items-center rounded-xl bg-white py-2 shadow-sm ring-1 ring-slate-200">
                <span className="text-[11px] font-bold tracking-wider text-blue-600">{mes}</span>
                <span className="text-2xl font-bold leading-none text-slate-900">{dia}</span>
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h4 className="font-semibold text-slate-900">{ev.titulo}</h4>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${colorTipo(ev.tipo)}`}>
                    {ev.tipo}
                  </span>
                </div>
                {ev.descripcion && (
                  <p className="mt-1 text-sm text-slate-600">{ev.descripcion}</p>
                )}
              </div>

              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEventoEditar(ev);
                    setModalAbierto(true);
                  }}
                  title="Editar"
                  aria-label={`Editar ${ev.titulo}`}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                >
                  <Pencil size={15} />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(ev)}
                  title="Eliminar"
                  aria-label={`Eliminar ${ev.titulo}`}
                  className="rounded-lg border border-slate-200 bg-white p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </li>
          );
        })}

        {cargando && (
          <li className="py-10 text-center text-sm text-slate-500">Cargando…</li>
        )}
        {!cargando && eventos.length === 0 && (
          <li className="py-10 text-center text-sm text-slate-500">
            No hay eventos programados.
          </li>
        )}
      </ul>

      <EventoModal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        onSave={handleSave}
        eventoEditar={eventoEditar}
      />
    </section>
  );
}