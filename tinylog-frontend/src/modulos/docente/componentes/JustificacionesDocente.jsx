import { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Clock3, FileCheck2 } from "lucide-react";
import {
  aprobarJustificacion,
  getJustificacionesPorDocente,
} from "../../../api/justificaciones";
import { useAuth } from "../../../context/AuthContext";

const estadoNormalizado = (estado = "") => String(estado).trim().toUpperCase();

export default function JustificacionesDocente() {
  const { user } = useAuth();
  const docenteId = user?.id ? String(user.id) : "";
  const [lista, setLista] = useState([]);
  const [filtro, setFiltro] = useState("PENDIENTE");
  const [cargando, setCargando] = useState(true);
  const [aprobandoId, setAprobandoId] = useState(null);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const cargar = useCallback(async (signal) => {
    if (!docenteId) {
      setError("La sesión no incluye el ID del docente.");
      setCargando(false);
      return;
    }
    setCargando(true);
    setError("");
    try {
      setLista(await getJustificacionesPorDocente(docenteId, { signal }));
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "No se pudieron cargar las justificaciones.");
      }
    } finally {
      if (!signal?.aborted) setCargando(false);
    }
  }, [docenteId]);

  useEffect(() => {
    const controller = new AbortController();
    cargar(controller.signal);
    return () => controller.abort();
  }, [cargar]);

  const aprobar = async (justificacion) => {
    setError("");
    setMensaje("");
    setAprobandoId(justificacion.id);
    try {
      await aprobarJustificacion({
        id: justificacion.id,
        docenteId: Number(docenteId),
      });
      setMensaje(`Justificación #${justificacion.id} aprobada correctamente.`);
      await cargar();
    } catch (err) {
      setError(err.message || "No se pudo aprobar la justificación.");
    } finally {
      setAprobandoId(null);
    }
  };

  const filtradas = lista.filter((item) =>
    filtro === "TODAS"
      ? true
      : estadoNormalizado(item.estado) === filtro
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <FileCheck2 size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Revisión de ausencias
            </p>
            <h2 className="mt-1 text-xl font-bold">Justificaciones recibidas</h2>
          </div>
        </div>
        <select
          value={filtro}
          onChange={(event) => setFiltro(event.target.value)}
          className="rounded-xl border border-white/20 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
        >
          <option value="PENDIENTE">Pendientes</option>
          <option value="APROBADO">Aprobadas</option>
          <option value="TODAS">Todas</option>
        </select>
      </header>

      <div className="p-5 sm:p-6">
        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">{error}</p>}
        {mensaje && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">{mensaje}</p>}

        {cargando ? (
          <p className="py-10 text-center text-sm text-slate-500">Cargando justificaciones…</p>
        ) : filtradas.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No hay justificaciones en este estado.</p>
        ) : (
          <div className="space-y-3">
            {filtradas.map((item) => {
              const pendiente = estadoNormalizado(item.estado) === "PENDIENTE";
              return (
                <article key={item.id} className="rounded-2xl border border-slate-200 p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-slate-900">#{item.id} · {item.motivo}</h3>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${pendiente ? "bg-amber-50 text-amber-800" : "bg-emerald-50 text-emerald-800"}`}>
                          {pendiente ? <Clock3 size={13} /> : <CheckCircle2 size={13} />}
                          {item.estado}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-slate-600">{item.descripcion}</p>
                    </div>
                    {pendiente && (
                      <button
                        type="button"
                        disabled={aprobandoId === item.id}
                        onClick={() => aprobar(item)}
                        className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                      >
                        {aprobandoId === item.id ? "Aprobando…" : "Aprobar"}
                      </button>
                    )}
                  </div>
                  <dl className="mt-4 grid gap-2.5 border-t border-slate-100 pt-3 text-xs sm:grid-cols-2 lg:grid-cols-4">
                    <div><dt className="font-semibold text-slate-500">Acudiente</dt><dd className="mt-0.5 font-medium text-slate-800">{item.nombreAcudiente || `ID ${item.acudienteId ?? "—"}`}</dd></div>
                    <div><dt className="font-semibold text-slate-500">Estudiante</dt><dd className="mt-0.5 font-medium text-slate-800">{item.nombreEstudiante || `ID ${item.estudianteId ?? "—"}`}</dd></div>
                    <div><dt className="font-semibold text-slate-500">Curso</dt><dd className="mt-0.5 font-medium text-slate-800">{item.curso || "—"}</dd></div>
                    <div><dt className="font-semibold text-slate-500">Fecha ausencia</dt><dd className="mt-0.5 font-medium text-slate-800">{item.fechaAusencia || "—"}</dd></div>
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
