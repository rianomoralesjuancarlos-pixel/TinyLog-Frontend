import { useEffect, useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, Clock3, Save, XCircle } from "lucide-react";
import { listarEstudiantes } from "../../../api/estudiantes";

const hoy = () => new Date().toISOString().slice(0, 10);

const iniciales = (nombre = "") =>
  nombre
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0])
    .join("")
    .toUpperCase();

export default function AsistenciaDocente() {
  const [estudiantes, setEstudiantes] = useState([]);
  const [fecha, setFecha] = useState(hoy());
  const [registros, setRegistros] = useState({});
  const [observaciones, setObservaciones] = useState({});
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    const cargar = async () => {
      setCargando(true);
      setError("");
      try {
        const lista = await listarEstudiantes();
        setEstudiantes(Array.isArray(lista) ? lista : []);
        setRegistros((actual) =>
          Object.fromEntries(
            (Array.isArray(lista) ? lista : []).map((estudiante) => [
              estudiante.id,
              actual[estudiante.id] || "PRESENTE",
            ])
          )
        );
      } catch (err) {
        setError(err.message || "No se pudo cargar la lista de estudiantes.");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, []);

  useEffect(() => {
    try {
      const guardado = JSON.parse(
        sessionStorage.getItem(`tinylog-asistencia-${fecha}`) || "null"
      );
      if (guardado) {
        setRegistros((actual) => ({ ...actual, ...guardado.registros }));
        setObservaciones(guardado.observaciones || {});
      } else {
        setObservaciones({});
      }
    } catch {
      setObservaciones({});
    }
  }, [fecha]);

  const resumen = useMemo(() => {
    const valores = Object.values(registros);
    return {
      presentes: valores.filter((estado) => estado === "PRESENTE").length,
      retardos: valores.filter((estado) => estado === "RETARDO").length,
      ausentes: valores.filter((estado) => estado === "AUSENTE").length,
    };
  }, [registros]);

  const marcarTodos = (estado) => {
    setRegistros(
      Object.fromEntries(estudiantes.map((estudiante) => [estudiante.id, estado]))
    );
  };

  const guardarAsistencia = () => {
    setError("");
    setMensaje("");
    setGuardando(true);
    try {
      sessionStorage.setItem(
        `tinylog-asistencia-${fecha}`,
        JSON.stringify({ fecha, registros, observaciones })
      );
      setMensaje(`Asistencia del ${fecha} guardada correctamente.`);
    } catch {
      setError("No fue posible guardar la asistencia.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <ClipboardCheck size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
              Registro diario
            </p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
              Tomar asistencia
            </h2>
            <p className="mt-1 text-sm text-emerald-100/75">
              Selecciona el estado de cada estudiante.
            </p>
          </div>
        </div>
        <label className="text-xs font-semibold text-emerald-100">
          Fecha
          <input
            type="date"
            value={fecha}
            max={hoy()}
            onChange={(event) => setFecha(event.target.value)}
            className="mt-1 block rounded-xl border border-white/20 bg-white px-3 py-2 text-sm font-semibold text-slate-900"
          />
        </label>
      </header>

      <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-3 sm:p-5">
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
          <p className="text-xl font-bold text-emerald-800">{resumen.presentes}</p>
          <p className="mt-1 text-xs font-medium text-emerald-700">Presentes</p>
        </div>
        <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
          <p className="text-xl font-bold text-amber-800">{resumen.retardos}</p>
          <p className="mt-1 text-xs font-medium text-amber-700">Retardos</p>
        </div>
        <div className="rounded-2xl border border-rose-100 bg-rose-50 p-4">
          <p className="text-xl font-bold text-rose-700">{resumen.ausentes}</p>
          <p className="mt-1 text-xs font-medium text-rose-700">Ausentes</p>
        </div>
      </div>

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

        <div className="mb-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => marcarTodos("PRESENTE")} className="rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800">
            Marcar todos presentes
          </button>
          <button type="button" onClick={() => marcarTodos("AUSENTE")} className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
            Marcar todos ausentes
          </button>
        </div>

        {cargando ? (
          <p className="py-10 text-center text-sm text-slate-500">Cargando estudiantes…</p>
        ) : estudiantes.length === 0 ? (
          <p className="py-10 text-center text-sm text-slate-500">No hay estudiantes matriculados.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
                  <th className="px-4 py-3 font-semibold">Estudiante</th>
                  <th className="px-4 py-3 font-semibold">Estado</th>
                  <th className="px-4 py-3 font-semibold">Observación</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {estudiantes.map((estudiante) => (
                  <tr key={estudiante.id}>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                          {iniciales(`${estudiante.nombre} ${estudiante.apellido}`)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-900">{estudiante.nombre} {estudiante.apellido}</p>
                          <p className="text-xs text-slate-500">{estudiante.nivel} · {estudiante.salon}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex gap-1.5">
                        {[
                          ["PRESENTE", "Presente", CheckCircle2, "emerald"],
                          ["RETARDO", "Retardo", Clock3, "amber"],
                          ["AUSENTE", "Ausente", XCircle, "rose"],
                        ].map(([estado, label, Icono, color]) => {
                          const activo = registros[estudiante.id] === estado;
                          return (
                            <button
                              key={estado}
                              type="button"
                              title={label}
                              onClick={() => setRegistros((actual) => ({ ...actual, [estudiante.id]: estado }))}
                              className={`inline-flex size-9 items-center justify-center rounded-lg border transition ${
                                activo
                                  ? color === "emerald"
                                    ? "border-emerald-600 bg-emerald-600 text-white"
                                    : color === "amber"
                                      ? "border-amber-500 bg-amber-500 text-white"
                                      : "border-rose-600 bg-rose-600 text-white"
                                  : "border-slate-200 bg-white text-slate-400 hover:border-slate-300"
                              }`}
                            >
                              <Icono size={16} />
                            </button>
                          );
                        })}
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <input
                        type="text"
                        value={observaciones[estudiante.id] || ""}
                        onChange={(event) =>
                          setObservaciones((actual) => ({
                            ...actual,
                            [estudiante.id]: event.target.value,
                          }))
                        }
                        className="campo"
                        placeholder="Opcional"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!cargando && estudiantes.length > 0 && (
          <div className="mt-5 flex justify-end">
            <button
              type="button"
              disabled={guardando}
              onClick={guardarAsistencia}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800 disabled:opacity-50"
            >
              <Save size={16} />
              {guardando ? "Guardando…" : "Guardar asistencia"}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
