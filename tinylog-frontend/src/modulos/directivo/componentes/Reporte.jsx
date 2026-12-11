import { useState } from "react";
import { FileText, Plus, Trash2, TrendingUp, ClipboardList, UserX } from "lucide-react";
import { listarEstudiantes } from "../../../api/estudiantes";
import { eliminarReporte, generarReporte, listarReportes } from "../../../api/reporte";
import { useLista } from "../hooks/useLista";
import ReporteModal from "../modals/ReporteModal";

const porcentaje = (v) => Number((v ?? 0).toFixed(1));

export default function Reportes() {
  const reportes = useLista(listarReportes);
  const estudiantes = useLista(listarEstudiantes);
  const [modalAbierto, setModalAbierto] = useState(false);
  const [error, setError] = useState("");

  const datos = reportes.datos;
  const promedio = datos.length
    ? porcentaje(datos.reduce((s, r) => s + (r.porcentajeAsistencia ?? 0), 0) / datos.length)
    : 0;
  const totalAusentes = datos.reduce((s, r) => s + (r.totalAusentes ?? 0), 0);

  const resumen = [
    { titulo: "Reportes generados", valor: datos.length, icono: ClipboardList, color: "bg-blue-50 text-blue-600" },
    { titulo: "Asistencia promedio", valor: `${promedio}%`, icono: TrendingUp, color: "bg-emerald-50 text-emerald-600" },
    { titulo: "Total de ausencias", valor: totalAusentes, icono: UserX, color: "bg-amber-50 text-amber-600" },
  ];

  const guardar = async (cuerpo) => {
    await generarReporte(cuerpo);
    await reportes.recargar();
  };

  const eliminar = async (r) => {
    if (!window.confirm(`¿Eliminar el reporte "${r.titulo}"?`)) return;
    try {
      await eliminarReporte(r.id);
      setError("");
      await reportes.recargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const mensaje = error || reportes.error;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {resumen.map(({ titulo, valor, icono: Icono, color }) => (
          <div key={titulo} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className={`flex size-12 items-center justify-center rounded-2xl ${color}`}>
              <Icono size={22} />
            </div>
            <div>
              <p className="text-sm text-slate-500">{titulo}</p>
              <p className="text-2xl font-bold text-slate-900">{valor}</p>
            </div>
          </div>
        ))}
      </div>

      <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
              <FileText size={22} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Reportes de asistencia</h3>
              <p className="text-sm text-slate-500">Consolidado por periodo</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setModalAbierto(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:brightness-110"
          >
            <Plus size={16} />
            Generar reporte
          </button>
        </div>

        {mensaje && (
          <p role="alert" className="mx-5 mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {mensaje}
          </p>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-semibold">Reporte</th>
                <th className="px-5 py-3 font-semibold">Periodo</th>
                <th className="px-5 py-3 font-semibold">Asistencia</th>
                <th className="px-5 py-3 font-semibold">Presentes</th>
                <th className="px-5 py-3 font-semibold">Ausentes</th>
                <th className="px-5 py-3 text-right font-semibold">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {datos.map((r) => {
                const n = porcentaje(r.porcentajeAsistencia);
                return (
                  <tr key={r.id} className="transition hover:bg-blue-50/40">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-800">{r.titulo}</p>
                      <span className="mt-1 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700">
                        {r.tipoReporte}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      {r.fechaInicio} <span className="text-slate-400">→</span> {r.fechaFin}
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="h-2 w-28 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${n >= 90 ? "bg-emerald-500" : "bg-amber-400"}`}
                            style={{ width: `${Math.min(n, 100)}%` }}
                          />
                        </div>
                        <span className="font-bold text-slate-800">{n}%</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{r.totalPresentes}</td>
                    <td className="px-5 py-4 text-slate-600">{r.totalAusentes}</td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => eliminar(r)}
                          title="Eliminar"
                          aria-label={`Eliminar ${r.titulo}`}
                          className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {reportes.cargando && (
            <p className="px-5 py-12 text-center text-sm text-slate-500">Cargando…</p>
          )}
          {!reportes.cargando && datos.length === 0 && (
            <p className="px-5 py-12 text-center text-sm text-slate-500">
              Aún no hay reportes. Pulsa «Generar reporte» para crear el primero.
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