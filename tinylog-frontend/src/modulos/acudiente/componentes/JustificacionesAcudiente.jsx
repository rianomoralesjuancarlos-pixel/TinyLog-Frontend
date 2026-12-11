import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, FileCheck2, Send } from "lucide-react";
import {
  crearJustificacion,
  getJustificacionesPorAcudiente,
} from "../../../api/justificaciones";
import { listarEstudiantesPorAcudiente } from "../../../api/estudiantes";
import { useAuth } from "../../../context/AuthContext";

// Fecha local de hoy (YYYY-MM-DD), sin desfase de zona horaria
const FECHA_HOY = new Date().toLocaleDateString("sv-SE");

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

const textoCurso = (estudiante) =>
  [estudiante?.nivel, estudiante?.salon]
    .map((v) => String(v || "").trim())
    .filter(Boolean)
    .join(" · ");

export default function JustificacionesAcudiente() {
  const { user } = useAuth();
  const acudienteId = user?.id ? String(user.id) : "";

  const [justificaciones, setJustificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [estudiantes, setEstudiantes] = useState([]);
  const [estudianteId, setEstudianteId] = useState("");
  const [fechaAusencia, setFechaAusencia] = useState("");
  const [motivo, setMotivo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const estudianteSeleccionado = estudiantes.find(
    (e) => String(e.id) === String(estudianteId)
  );

  // Niños del acudiente que inició sesión
  useEffect(() => {
    if (!acudienteId) return;
    let vigente = true;
    listarEstudiantesPorAcudiente(acudienteId)
      .then((lista) => {
        if (!vigente) return;
        setEstudiantes(lista);
        // Si solo tiene un niño, se deja seleccionado
        if (lista.length === 1) setEstudianteId(String(lista[0].id));
      })
      .catch((err) =>
        vigente && setError(err.message || "No se pudieron cargar tus niños.")
      );
    return () => {
      vigente = false;
    };
  }, [acudienteId]);

  const cargarMisJustificaciones = async (idAcudiente, signal) => {
    if (!idAcudiente) {
      setJustificaciones([]);
      setCargando(false);
      return;
    }
    setCargando(true);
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
      setError("No se pudo identificar al acudiente. Vuelve a iniciar sesión.");
      return;
    }
    if (!estudianteId) {
      setError("Selecciona el estudiante que tuvo la ausencia.");
      return;
    }
    if (!estudianteSeleccionado?.docenteId) {
      setError("El estudiante no tiene un docente responsable asignado.");
      return;
    }

    setEnviando(true);
    try {
      const creada = await crearJustificacion({
        acudienteId: Number(acudienteId),
        estudianteId: Number(estudianteId),
        docenteId: Number(estudianteSeleccionado.docenteId),
        curso: textoCurso(estudianteSeleccionado),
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
      if (estudiantes.length !== 1) setEstudianteId("");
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

          {estudiantes.length === 0 && !error && (
            <p className="mb-4 rounded-xl bg-amber-50 p-3.5 text-sm text-amber-800">
              Todavía no tienes niños matriculados. Pídele a la rectoría que los registre.
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block text-sm font-semibold text-slate-700">
                Estudiante *
                <select
                  required
                  value={estudianteId}
                  onChange={(event) => setEstudianteId(event.target.value)}
                  className="campo mt-1"
                >
                  <option value="">Selecciona un estudiante</option>
                  {estudiantes.map((estudiante) => (
                    <option key={estudiante.id} value={estudiante.id}>
                      {estudiante.nombre} {estudiante.apellido}
                    </option>
                  ))}
                </select>
                {estudianteSeleccionado && textoCurso(estudianteSeleccionado) && (
                  <span className="mt-1 block text-xs font-medium text-emerald-700">
                    Curso: {textoCurso(estudianteSeleccionado)}
                  </span>
                )}
                {estudianteSeleccionado?.nombreDocente && (
                  <span className="mt-1 block text-xs font-medium text-slate-600">
                    Docente: {estudianteSeleccionado.nombreDocente}
                  </span>
                )}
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
                  max={FECHA_HOY}
                  value={fechaAusencia}
                  onChange={(event) => setFechaAusencia(event.target.value)}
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
              disabled={enviando || estudiantes.length === 0}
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
                      #{item.id ?? "—"} · {item.motivo}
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
                      <dt className="font-semibold text-slate-500">Estudiante</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreEstudiante || (item.estudianteId ? `ID: ${item.estudianteId}` : "—")}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Enviada el</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {formatearFechaHora(item.fechaCreacion)}
                      </dd>
                    </div>

                    <div>
                      <dt className="font-semibold text-slate-500">Revisada por</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.nombreDocente || "Sin asignar"}
                      </dd>
                    </div>

                    <div className="sm:col-span-1 lg:col-span-2">
                      <dt className="font-semibold text-slate-500">Fecha de revisión</dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {item.fechaRevision ? formatearFechaHora(item.fechaRevision) : "Pendiente de revisión"}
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