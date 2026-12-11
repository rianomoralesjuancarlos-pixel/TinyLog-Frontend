import { useEffect, useState } from "react";
import { CheckCircle2, FileCheck2, Send } from "lucide-react";
import {
    crearJustificacion,
    getJustificacionesPorAcudiente,
} from "../../../api/justificaciones";
import { useAuth } from "../../../context/AuthContext";

const normalizarEstado = (estado = "") => String(estado).trim().toUpperCase();

export default function JustificacionesAcudiente() {
    const { user } = useAuth();

    const [justificaciones, setJustificaciones] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [enviando, setEnviando] = useState(false);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const [acudienteId, setAcudienteId] = useState(user?.id ? String(user.id) : "");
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
        const data = await getJustificacionesPorAcudiente(idAcudiente, { signal });
        setJustificaciones(Array.isArray(data) ? data : data?.content ?? []);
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
        setError("No se encontró el ID del acudiente.");
        return;
    }

    setEnviando(true);
    try {
        await crearJustificacion({
        acudienteId: Number(acudienteId),
        fechaAusencia,
        motivo: motivo.trim(),
        descripcion: descripcion.trim(),
        });
        setMensaje("Justificación enviada. Quedará en estado PENDIENTE hasta que el docente la revise.");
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
                Reporta el motivo de la ausencia y revisa si ya fue aprobada.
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
            <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
                {mensaje}
            </p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-slate-700">
                ID Acudiente
                <input
                    type="number"
                    min="1"
                    required
                    value={acudienteId}
                    readOnly={Boolean(user?.id)}
                    onChange={(e) => setAcudienteId(e.target.value)}
                    className="campo mt-1"
                    placeholder="Ej. 3"
                />
                </label>

                <label className="block text-sm font-semibold text-slate-700">
                Fecha de ausencia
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
                Motivo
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
                Descripción
                <textarea
                rows={3}
                maxLength={255}
                required
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                className="campo mt-1"
                placeholder="Indica los detalles de la ausencia..."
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
        <h3 className="text-base font-bold text-slate-900">Mis justificaciones enviadas</h3>

        {cargando ? (
            <p className="mt-3 text-sm text-slate-500">Cargando justificaciones…</p>
        ) : justificaciones.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">Aún no has enviado justificaciones.</p>
        ) : (
            <div className="mt-4 space-y-3">
            {justificaciones.map((item) => {
                const esPendiente = normalizarEstado(item.estado) === "PENDIENTE";
                return (
                <article
                    key={item.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/40 p-4"
                >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-slate-900">
                        #{item.id} · {item.motivo}
                    </span>
                    <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        esPendiente
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-800"
                        }`}
                    >
                        {!esPendiente && <CheckCircle2 size={13} />}
                        {item.estado || "PENDIENTE"}
                    </span>
                    </div>
                    <p className="mt-1.5 text-sm text-slate-600">{item.descripcion}</p>
                    <p className="mt-2 text-xs text-slate-500">
                    Fecha de ausencia: {item.fechaAusencia}
                    {item.nombreDocente ? ` · Revisado por: ${item.nombreDocente}` : ""}
                    </p>
                </article>
                );
            })}
            </div>
        )}
        </section>
    </div>
    );
}