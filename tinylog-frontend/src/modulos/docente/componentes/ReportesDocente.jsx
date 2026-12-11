import { useState } from "react";
import { FileText, Plus, Send, TrendingUp, UserX } from "lucide-react";
import { generarReporte, listarReportes } from "../../../api/reporte";
import { listarEstudiantes } from "../../../api/estudiantes";
import { useLista } from "../../directivo/hooks/useLista";
import ReporteModal from "../../directivo/modals/ReporteModal";
import { useAuth } from "../../../context/AuthContext";

const porcentaje = (valor) => Number((valor ?? 0).toFixed(1));

export default function ReportesDocente() {
  const { user } = useAuth();
  const reportes = useLista(listarReportes);
  const estudiantes = useLista(listarEstudiantes);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const datos = reportes.datos;
  const promedio = datos.length
    ? porcentaje(
        datos.reduce(
          (total, reporte) => total + (reporte.porcentajeAsistencia ?? 0),
          0
        ) / datos.length
      )
    : 0;
  const totalAusentes = datos.reduce(
    (total, reporte) => total + (reporte.totalAusentes ?? 0),
    0
  );

  const guardar = async (cuerpo) => {
    const nombreDocente =
      user?.nombreCompleto || user?.nombre || user?.email || user?.user || "Docente";
    const observacionDocente = `Enviado por el docente ${nombreDocente}${user?.id ? ` (ID ${user.id})` : ""}`;
    const observaciones = cuerpo.observaciones
      ? `${observacionDocente}. ${cuerpo.observaciones}`
      : observacionDocente;

    await generarReporte({ ...cuerpo, observaciones });
    setMensaje("Reporte enviado al directivo correctamente.");
    setError("");
    await reportes.recargar();
  };

  const mensajeGeneral = error || reportes.error;

  return (
    <div className="space-y-6">
      {mensaje && (
        <p role="status" className="rounded-xl bg-emerald-50 p-3.5 text-sm font-medium text-emerald-800">
          {mensaje}
        </p>
      )}
      {mensajeGeneral && (
        <p role="alert" className="rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
          {mensajeGeneral}
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <FileText size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Reportes enviados</p>
            <p className="text-2xl font-bold text-slate-900">{datos.length}</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <TrendingUp size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Asistencia promedio</p>
            <p className="text-2xl font-bold text-slate-900">{promedio}%</p>
          </div>
        </div>
        <div className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <UserX size={22} />
          </div>
          <div>
            <p className="text-sm text-slate-500">Total de ausencias</p>
            <p className="text-2xl font-bold text-slate-900">{totalAusentes}</p>
          </div>
        </div>
      </div>

      <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:px-8">
          <div className="flex items-center gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
              <Send size={22} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">
                Rendición de asistencia
              </p>
              <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                Reportes para el directivo
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              setMensaje("");
              setError("");
              setModalAbierto(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-emerald-800 shadow-sm transition hover:bg-emerald-50"
          >
            <Plus size={16} />
            Generar y enviar
          </button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
                <th className="px-5 py-3 font-semibold">Reporte</th>
                <th className="px-5 py-3 font-semibold">Periodo</th>
                <th className="px-5 py-3 font-semibold">Asistencia</th>
                <th className="px-5 py-3 font-semibold">Presentes</th>
                <th className="px-5 py-3 font-semibold">Ausentes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {datos.map((reporte) => (
                <tr key={reporte.id} className="transition hover:bg-emerald-50/40">
                  <td className="px-5 py-4">
                    <p className="font-semibold text-slate-800">{reporte.titulo}</p>
                    <p className="mt-1 text-xs text-slate-500">{reporte.tipoReporte}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {reporte.fechaInicio} → {reporte.fechaFin}
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-800">
                    {porcentaje(reporte.porcentajeAsistencia)}%
                  </td>
                  <td className="px-5 py-4 text-slate-600">{reporte.totalPresentes}</td>
                  <td className="px-5 py-4 text-slate-600">{reporte.totalAusentes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {reportes.cargando && (
            <p className="px-5 py-12 text-center text-sm text-slate-500">Cargando reportes…</p>
          )}
          {!reportes.cargando && datos.length === 0 && (
            <p className="px-5 py-12 text-center text-sm text-slate-500">
              Aún no hay reportes enviados al directivo.
            </p>
          )}
        </div>
      </section>

      {modalAbierto && (
        <ReporteModal
          estudiantes={estudiantes.datos}
          onSave={guardar}
          onClose={() => setModalAbierto(false)}
        />
      )}
    </div>
  );
}
