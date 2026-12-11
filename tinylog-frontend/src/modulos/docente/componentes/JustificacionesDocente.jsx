import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, FileCheck2, Filter } from "lucide-react";
import { aprobarJustificacion, getJustificaciones } from "../../../api/justificaciones";
import { useAuth } from "../../../context/AuthContext";

const normalizarEstado = (estado = "") => String(estado).trim().toUpperCase();

const formatearFechaHora = (valor) => {
  if (!valor) return "Pendiente";
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return String(valor);
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(fecha);
};

export default function JustificacionesDocente() {
  const { user } = useAuth();
  const [justificaciones, setJustificaciones] = useState([]);
  const [filtro, setFiltro] = useState("PENDIENTE");
  const [cargando, setCargando] = useState(true);
  const [aprobandoId, setAprobandoId] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const docenteId = user?.id ? String(user.id) : "";

  const cargarLista = async (signal) => {
    setCargando(true);
    setError("");
    try {
      const lista = await getJustificaciones({ signal });
      setJustificaciones(lista);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "No se pudieron cargar las justificaciones.");
      }
    } finally {
      if (!signal?.aborted) setCargando(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    cargarLista(controller.signal);
    return () => controller.abort();
  }, []);

  const aprobar = async (justificacion) => {
    setError("");
    setMensaje("");
    if (!docenteId) {
      setError("La sesión no incluye el ID del docente.");
      return;
    }
    setAprobandoId(justificacion.id);
    try {
      await aprobarJustificacion({
        id: justificacion.id,
        docenteId: Number(docenteId),
      });
      setMensaje(`Justificación #${justificacion.id} aprobada correctamente.`);
      await cargarLista();
    } catch (err) {
      setError(err.message || "No se pudo aprobar la justificación.");
    } finally {
      setAprobandoId(null);
    }
  };

  const pendientes = justificaciones.filter(
    (item) => normalizarEstado(item.estado) === "PENDIENTE"
  ).length;
  const aprobadas = justificaciones.filter(
    (item) => normalizarEstado(item.estado) === "APROBADO"
  ).length;
  const filtradas = justificaciones.filter((item) =>
    filtro === "TODAS" ? true : normalizarEstado(item.estado) === filtro
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <FileCheck2 size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Revisión de ausencias
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Justificaciones
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              {pendientes} pendientes · {aprobadas} aprobadas
            </p>
          </div>
        </div>
        <label className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-sm">
          <Filter size={16} />
          <select
            value={filtro}
            onChange={(event) => setFiltro(event.target.value)}
            className="bg-transparent text-sm font-semibold outline-none"
          >
            <option className="text-slate-900" value="PENDIENTE">Pendientes</option>
            <option className="text-slate-900" value="APROBADO">Aprobadas</option>
            <option className="text-slate-900" value="TODAS">Todas</option>
          </select>
        </label>
      </header>

      <div className="p-5 sm:p-6">
        {error && (
          <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
            {error}
          </p>
        )}
        {mensaje && (
          <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
            {mensaje}
          </p>
        )}

        {cargando ? (
          <p className="py-10 text-center text-sm text-slate-500">Cargando justificaciones…</p>
        ) : filtradas.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">
            No hay justificaciones en este estado.
          </p>
        ) : (
          <div className="space-y-3">
            {filtradas.map((item) => {
              const pendiente = normalizarEstado(item.estado) === "PENDIENTE";
              return (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 sm:p-5"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">
                          #{item.id} · {item.motivo}
                        </h3>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                            pendiente
                              ? "bg-amber-50 text-amber-800"
                              : "bg-emerald-50 text-emerald-800"
                          }`}
                        >
                          {pendiente ? <Clock3 size={13} /> : <CheckCircle2 size={13} />}
                          {item.estado || "PENDIENTE"}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">{item.descripcion}</p>
                    </div>

                    {pendiente && (
                      <button
                        type="button"
                        disabled={aprobandoId === item.id}
                        onClick={() => aprobar(item)}
                        className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                      >
                        {aprobandoId === item.id ? "Aprobando…" : "Aprobar"}
                      </button>
                    )}
                  </div>

                  <dl className="mt-4 grid gap-2.5 border-t border-slate-100 pt-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    <div>
                      <dt className="font-semibold text-slate-500">Fecha ausencia</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{item.fechaAusencia || "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-500">Acudiente</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreAcudiente || `ID ${item.acudienteId ?? "—"}`}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-500">Fecha solicitud</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{formatearFechaHora(item.fechaCreacion)}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-500">Revisada por</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreDocente || (item.docenteId ? `Docente ID ${item.docenteId}` : "Sin revisar")}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
