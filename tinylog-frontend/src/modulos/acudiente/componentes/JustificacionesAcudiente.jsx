import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, FileCheck2, Send } from "lucide-react";
import {
  crearJustificacion,
  getJustificacionesPorAcudiente,
} from "../../../api/justificaciones";
import { useAuth } from "../../../context/AuthContext";

const normalizarEstado = (estado = "") => String(estado).trim().toUpperCase();

const formatearFechaHora = (valor) => {
  if (!valor) return "Pendiente de revisión";
  const fecha = new Date(valor);
  if (Number.isNaN(fecha.getTime())) return String(valor);
  return new Intl.DateTimeFormat("es-CO", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(fecha);
};

export default function JustificacionesAcudiente() {
  const { user } = useAuth();

  const [justificaciones, setJustificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [acudienteId, setAcudienteId] = useState(user?.id ? String(user.id) : "");
  const [estudianteId, setEstudianteId] = useState("");
  const [fechaAusencia, setFechaAusencia] = useState("");
  const [motivo, setMotivo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    if (user?.id && !acudienteId) {
      setAcudienteId(String(user.id));
    }
  }, [user?.id, acudienteId]);

  const cargarMisJustificaciones = async (idAcudiente, signal) => {
    if (!idAcudiente) {
      setJustificaciones([]);
      setCargando(false);
      return;
    }

    setCargando(true);
    setError("");
    try {
      const lista = await getJustificacionesPorAcudiente(idAcudiente, { signal });
      setJustificaciones(lista);
    } catch (err) {
      if (err.name !== "AbortError") {
        setError(err.message || "No se pudieron cargar tus justificaciones.");
      }
    } finally {
      if (!signal?.aborted) setCargando(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    cargarMisJustificaciones(acudienteId, controller.signal);
    return () => controller.abort();
  }, [acudienteId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMensaje("");

    if (!acudienteId) {
      setError("Indica el ID del acudiente.");
      return;
    }

    setEnviando(true);
    try {
      const creada = await crearJustificacion({
        acudienteId: Number(acudienteId),
        estudianteId: estudianteId ? Number(estudianteId) : null,
        fechaAusencia,
        motivo,
        descripcion,
      });
      setMensaje(
        `Justificación #${creada.id ?? ""} para ${
          creada.nombreEstudiante || "el estudiante"
        } registrada en estado ${creada.estado || "PENDIENTE"}.`
      );
      setEstudianteId("");
      setFechaAusencia("");
      setMotivo("");
      setDescripcion("");
      await cargarMisJustificaciones(acudienteId);
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="space-y-6">
      <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
        <header className="flex items-center gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <FileCheck2 size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Inasistencias del niño/a
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Enviar justificación
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              Indica el estudiante, la fecha y el motivo para que el docente lo vea claramente.
            </p>
          </div>
        </header>

        <div className="p-5 sm:p-6">
          {error && (
            <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
              {error}
            </p>
          )}
          {mensaje && (
            <p
              role="status"
              className="mb-4 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
            >
              {mensaje}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-sm font-semibold text-slate-700">
                ID Acudiente *
                <input
                  type="number"
                  min="1"
                  required
                  value={acudienteId}
                  onChange={(e) => setAcudienteId(e.target.value)}
                  className="campo mt-1"
                  placeholder="Ej. 3"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                ID Estudiante (niño/a) *
                <input
                  type="number"
                  min="1"
                  required
                  value={estudianteId}
                  onChange={(e) => setEstudianteId(e.target.value)}
                  className="campo mt-1"
                  placeholder="Ej. 1"
                />
              </label>

              <label className="block text-sm font-semibold text-slate-700">
                Fecha de ausencia *
                <input
                  type="date"
                  required
                  value={fechaAusencia}
                  onChange={(e) => setFechaAusencia(e.target.value)}
                  className="campo mt-1"
                />
              </label>
            </div>

            <label className="block text-sm font-semibold text-slate-700">
              Motivo *
              <input
                type="text"
                maxLength={100}
                required
                value={motivo}
                onChange={(e) => setMotivo(e.target.value)}
                className="campo mt-1"
                placeholder="Ej. Cita médica"
              />
            </label>

            <label className="block text-sm font-semibold text-slate-700">
              Descripción *
              <textarea
                rows={3}
                maxLength={255}
                required
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                className="campo mt-1"
                placeholder="Detalla el motivo de la ausencia..."
              />
            </label>

            <button
              type="submit"
              disabled={enviando}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
            >
              <Send size={16} />
              {enviando ? "Enviando…" : "Enviar justificación"}
            </button>
          </form>
        </div>
      </section>

      <section className="rounded-[28px] border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-bold text-slate-900">Detalle de justificaciones</h3>
          <span className="text-xs font-medium text-slate-500">
            Total: {justificaciones.length}
          </span>
        </div>

        {cargando ? (
          <p className="mt-3 text-sm text-slate-500">Cargando justificaciones…</p>
        ) : justificaciones.length === 0 ? (
          <p className="mt-3 text-sm text-slate-500">
            No hay justificaciones registradas para este acudiente.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            {justificaciones.map((item) => {
              const esPendiente = normalizarEstado(item.estado) === "PENDIENTE";
              return (
                <article
                  key={item.id ?? `${item.fechaAusencia}-${item.motivo}`}
                  className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="text-base font-bold text-slate-900">
                      ID #{item.id ?? "—"} · {item.nombreEstudiante || "Estudiante sin nombre"} ·{" "}
                      {item.motivo}
                    </h4>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                        esPendiente
                          ? "bg-amber-100 text-amber-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      {esPendiente ? <Clock3 size={13} /> : <CheckCircle2 size={13} />}
                      {item.estado || "PENDIENTE"}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-700">{item.descripcion}</p>

                  <dl className="mt-4 grid gap-2.5 border-t border-slate-200/80 pt-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <dt className="font-semibold text-slate-500">Niño/a (Estudiante)</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreEstudiante
                          ? `${item.nombreEstudiante} (ID: ${item.estudianteId ?? "—"})`
                          : `ID: ${item.estudianteId ?? "—"}`}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Fecha de ausencia</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.fechaAusencia || "—"}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Acudiente</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreAcudiente
                          ? `${item.nombreAcudiente} (ID: ${item.acudienteId ?? "—"})`
                          : `ID: ${item.acudienteId ?? "—"}`}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Fecha de creación</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {formatearFechaHora(item.fechaCreacion)}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Docente revisor</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreDocente || item.docenteId
                          ? `${item.nombreDocente || "Docente"} (ID: ${item.docenteId ?? "—"})`
                          : "Sin asignar"}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Fecha de revisión</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {formatearFechaHora(item.fechaRevision)}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}