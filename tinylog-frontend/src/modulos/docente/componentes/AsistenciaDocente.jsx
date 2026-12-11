import { useEffect, useMemo, useState } from "react";
import { ClipboardCheck, Save } from "lucide-react";
import { listarEstudiantesPorDocente } from "../../../api/estudiantes";
import { registrarAsistencia } from "../../../api/asistencias";
import { useAuth } from "../../../context/AuthContext";

const FECHA_HOY = new Date().toISOString().slice(0, 10);

export default function AsistenciaDocente() {
  const { user } = useAuth();
  const [estudiantes, setEstudiantes] = useState([]);
  const [fecha, setFecha] = useState(FECHA_HOY);
  const [estados, setEstados] = useState({});
  const [observaciones, setObservaciones] = useState({});
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    if (!user?.id) {
      setError("La sesión no incluye el ID del docente.");
      return;
    }
    listarEstudiantesPorDocente(user.id)
      .then((lista) => {
        setEstudiantes(lista);
        setEstados(Object.fromEntries(lista.map((estudiante) => [estudiante.id, "PRESENTE"])));
      })
      .catch((err) => setError(err.message));
  }, [user?.id]);

  const resumen = useMemo(() => ({
    presentes: Object.values(estados).filter((estado) => estado === "PRESENTE").length,
    tardanzas: Object.values(estados).filter((estado) => estado === "TARDANZA").length,
    ausentes: Object.values(estados).filter((estado) => estado === "AUSENTE").length,
  }), [estados]);

  const guardar = async () => {
    if (!user?.id) {
      setError("La sesión no incluye el ID del docente.");
      return;
    }
    setGuardando(true);
    setError("");
    setMensaje("");
    try {
      for (const estudiante of estudiantes) {
        const estadoEstudiante =
          String(estudiante.nivel || estudiante.salon || "Sin curso")
            .trim()
            .slice(0, 20);
        const observacion =
          String(observaciones[estudiante.id] || "").trim().slice(0, 255);
        await registrarAsistencia({
          estudianteId: estudiante.id,
          estudianteNombre: `${estudiante.nombre} ${estudiante.apellido}`.trim(),
          docenteId: Number(user.id),
          fecha,
          estadoEstudiante,
          estado: estados[estudiante.id] || "PRESENTE",
          observacion: observacion || null,
        });
      }
      setMensaje(`Asistencia del ${fecha} guardada correctamente.`);
    } catch (err) {
      setError(err.message || "No se pudo guardar la asistencia.");
    } finally {
      setGuardando(false);
    }
  };

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white">
      <header className="flex flex-wrap items-center justify-between gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
        <div className="flex items-center gap-4"><span className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10"><ClipboardCheck size={23} /></span><div><p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Registro diario</p><h2 className="mt-1 text-xl font-bold">Tomar asistencia</h2></div></div>
        <input type="date" max={FECHA_HOY} value={fecha} onChange={(event) => setFecha(event.target.value)} className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-900" />
      </header>
      <div className="grid gap-3 border-b border-slate-100 bg-slate-50 p-4 sm:grid-cols-3">
        <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3"><strong className="text-emerald-800">{resumen.presentes}</strong><p className="text-xs text-emerald-700">Presentes</p></div>
        <div className="rounded-xl border border-amber-100 bg-amber-50 p-3"><strong className="text-amber-800">{resumen.tardanzas}</strong><p className="text-xs text-amber-700">Tardanzas</p></div>
        <div className="rounded-xl border border-rose-100 bg-rose-50 p-3"><strong className="text-rose-800">{resumen.ausentes}</strong><p className="text-xs text-rose-700">Ausentes</p></div>
      </div>
      <div className="p-5 sm:p-6">
        {error && <p role="alert" className="mb-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {mensaje && <p role="status" className="mb-4 rounded-xl bg-emerald-50 p-3 text-sm font-medium text-emerald-800">{mensaje}</p>}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead><tr className="border-y border-slate-100 bg-slate-50 text-xs uppercase text-slate-500"><th className="px-4 py-3">Estudiante</th><th className="px-4 py-3">Estado</th><th className="px-4 py-3">Observación</th></tr></thead>
            <tbody className="divide-y divide-slate-100">{estudiantes.map((estudiante) => (
              <tr key={estudiante.id}>
                <td className="px-4 py-3 font-semibold text-slate-900">{estudiante.nombre} {estudiante.apellido}<p className="text-xs font-normal text-slate-500">{estudiante.nivel} · {estudiante.salon}</p></td>
                <td className="px-4 py-3"><select value={estados[estudiante.id] || "PRESENTE"} onChange={(event) => setEstados((actual) => ({ ...actual, [estudiante.id]: event.target.value }))} className="campo"><option value="PRESENTE">Presente</option><option value="TARDANZA">Tardanza</option><option value="AUSENTE">Ausente</option><option value="JUSTIFICADO">Justificado</option></select></td>
                <td className="px-4 py-3"><input type="text" maxLength={255} value={observaciones[estudiante.id] || ""} onChange={(event) => setObservaciones((actual) => ({ ...actual, [estudiante.id]: event.target.value }))} className="campo" placeholder="Opcional" /></td>
              </tr>
            ))}</tbody>
          </table>
        </div>
        {estudiantes.length > 0 && <div className="mt-5 flex justify-end"><button type="button" disabled={guardando} onClick={guardar} className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white disabled:opacity-50"><Save size={16} />{guardando ? "Guardando…" : "Guardar asistencia"}</button></div>}
      </div>
    </section>
  );
}
