import { useEffect, useState } from "react";
import { CheckCircle2, ClipboardCheck, Clock3, FileCheck2, Send } from "lucide-react";
import {
  aprobarJustificacion,
  crearJustificacion,
  getJustificaciones,
} from "../api/justificaciones";
import { useAuth } from "../context/AuthContext";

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

export default function Justificaciones() {
  const { user, tieneRol } = useAuth();

  const esDocenteODirectivo = tieneRol("DOCENTE") || tieneRol("DIRECTIVO");
  const esAcudiente = tieneRol("ACUDIENTE");

  const [justificaciones, setJustificaciones] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [acudienteId, setAcudienteId] = useState(
    esAcudiente && user?.id ? String(user.id) : ""
  );
  const [fechaAusencia, setFechaAusencia] = useState("");
  const [motivo, setMotivo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [enviandoCrear, setEnviandoCrear] = useState(false);

  const [docenteId, setDocenteId] = useState(
    esDocenteODirectivo && user?.id ? String(user.id) : ""
  );
  const [aprobandoId, setAprobandoId] = useState(null);

  useEffect(() => {
    if (esAcudiente && user?.id && !acudienteId) {
      setAcudienteId(String(user.id));
    }
    if (esDocenteODirectivo && user?.id && !docenteId) {
      setDocenteId(String(user.id));
    }
  }, [esAcudiente, esDocenteODirectivo, user?.id, acudienteId, docenteId]);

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

  const handleCrear = async (e) => {
    e.preventDefault();
    setError("");
    setMensaje("");
    setEnviandoCrear(true);

    try {
      const creada = await crearJustificacion({
        acudienteId: Number(acudienteId),
        fechaAusencia,
        motivo,
        descripcion,
      });
      setMensaje(`Justificación #${creada.id ?? ""} creada en estado ${creada.estado || "PENDIENTE"}.`);
      setFechaAusencia("");
      setMotivo("");
      setDescripcion("");
      await cargarLista();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviandoCrear(false);
    }
  };

  const handleAprobar = async (idJustificacion) => {
    setError("");
    setMensaje("");

    if (!docenteId) {
      setError("Indica el ID del docente que aprueba.");
      return;
    }

    setAprobandoId(idJustificacion);
    try {
      const aprobada = await aprobarJustificacion({
        id: Number(idJustificacion),
        docenteId: Number(docenteId),
      });
      setMensaje(
        `Justificación #${aprobada.id ?? idJustificacion} actualizada a ${aprobada.estado || "APROBADO"}.`
      );
      await cargarLista();
    } catch (err) {
      setError(err.message);
    } finally {
      setAprobandoId(null);
    }
  };

  const pendientes = justificaciones.filter(
    (j) => normalizarEstado(j.estado) === "PENDIENTE"
  ).length;
  const aprobadas = justificaciones.filter(
    (j) => normalizarEstado(j.estado) === "APROBADO"
  ).length;

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <FileCheck2 size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Gestión de ausencias
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Justificaciones
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              {justificaciones.length} totales · {pendientes} pendientes · {aprobadas} aprobadas
            </p>
          </div>
        </div>
      </header>

      <div className="space-y-6 p-5 sm:p-6">
        {error && (
          <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
            {error}
          </p>
        )}
        {mensaje && (
          <p
            role="status"
            className="rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800"
          >
            {mensaje}
          </p>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleCrear}
            className="space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5"
          >
            <div className="flex items-center gap-2">
              <Send size={17} className="text-emerald-700" />
              <h3 className="text-base font-bold text-slate-900">Registrar justificación</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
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
                placeholder="Detalle de la ausencia..."
              />
            </label>

            <button
              type="submit"
              disabled={enviandoCrear}
              className="w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
            >
              {enviandoCrear ? "Guardando…" : "Guardar justificación"}
            </button>
          </form>

          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <ClipboardCheck size={17} className="text-emerald-700" />
                <h3 className="text-base font-bold text-slate-900">Aprobación por docente</h3>
              </div>
              <p className="text-sm text-slate-600">
                Ingresa el <strong>ID del docente</strong> y pulsa <strong>Aprobar</strong> en cualquier
                registro pendiente para enviar <code className="rounded bg-slate-200/80 px-1.5 py-0.5 text-xs">{"{ id, docenteId }"}</code> a{" "}
                <code className="rounded bg-slate-200/80 px-1.5 py-0.5 text-xs">/api/justificaciones/aprobar</code>.
              </p>

              <label className="block text-sm font-semibold text-slate-700">
                ID Docente que aprueba *
                <input
                  type="number"
                  min="1"
                  value={docenteId}
                  onChange={(e) => setDocenteId(e.target.value)}
                  className="campo mt-1"
                  placeholder="Ej. 2"
                />
              </label>
            </div>

            <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 text-xs text-emerald-900">
              Usuario en sesión: <strong>{user?.nombreCompleto || user?.user || "Invitado"}</strong>{" "}
              {user?.roles?.length ? `(${user.roles.join(", ")})` : ""}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">Listado completo</h3>

          {cargando ? (
            <p className="text-sm text-slate-500">Cargando justificaciones…</p>
          ) : justificaciones.length === 0 ? (
            <p className="text-sm text-slate-500">No hay justificaciones registradas.</p>
          ) : (
            <div className="space-y-3">
              {justificaciones.map((item) => {
                const esPendiente = normalizarEstado(item.estado) === "PENDIENTE";
                return (
                  <article
                    key={item.id ?? `${item.fechaAusencia}-${item.motivo}`}
                    className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-200 sm:p-5"
                  >
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900">
                            ID #{item.id ?? "—"} · {item.motivo}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                              esPendiente
                                ? "bg-amber-50 text-amber-800"
                                : "bg-emerald-50 text-emerald-800"
                            }`}
                          >
                            {esPendiente ? <Clock3 size={13} /> : <CheckCircle2 size={13} />}
                            {item.estado || "PENDIENTE"}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600">{item.descripcion}</p>
                      </div>

                      {esPendiente && (
                        <button
                          type="button"
                          disabled={aprobandoId === item.id}
                          onClick={() => handleAprobar(item.id)}
                          className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
                        >
                          {aprobandoId === item.id ? "Aprobando…" : "Aprobar"}
                        </button>
                      )}
                    </div>

                    <dl className="mt-4 grid gap-2.5 border-t border-slate-100 pt-3 text-xs sm:grid-cols-2 lg:grid-cols-3">
                      <div>
                        <dt className="font-semibold text-slate-500">Fecha ausencia</dt>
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
                        <dt className="font-semibold text-slate-500">Fecha creación</dt>
                        <dd className="mt-0.5 font-medium text-slate-800">
                          {formatearFechaHora(item.fechaCreacion)}
                        </dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-slate-500">Docente</dt>
                        <dd className="mt-0.5 font-medium text-slate-800">
                          {item.nombreDocente || item.docenteId
                            ? `${item.nombreDocente || "Docente"} (ID: ${item.docenteId ?? "—"})`
                            : "Sin aprobar"}
                        </dd>
                      </div>
                      <div className="sm:col-span-2 lg:col-span-2">
                        <dt className="font-semibold text-slate-500">Fecha revisión</dt>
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
        </div>
      </div>
    </section>
  );
}