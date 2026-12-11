import { useState } from "react";
import { HeartPulse, Plus, Pencil, Trash2, Search, Phone } from "lucide-react";
import { listarEstudiantes } from "../../../api/estudiantes";
import {
  actualizarRegistro,
  crearRegistro,
  eliminarRegistro,
  listarRegistros,
} from "../../../api/registroDatos";
import { useLista } from "../hooks/useLista";
import RegistroDatosModal from "../modals/RegistroDatosModal";

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export default function RegistroDatos() {
  const registros = useLista(listarRegistros);
  const estudiantes = useLista(listarEstudiantes);
  const [filtro, setFiltro] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [registroEditar, setRegistroEditar] = useState(null);
  const [error, setError] = useState("");

  const nombreEst = (r) => `${r.nombreEstudiante ?? ""} ${r.apellidoEstudiante ?? ""}`.trim();

  const lista = registros.datos.filter((r) =>
    `${nombreEst(r)} ${r.tipoSangre} ${r.condicionesMedicas ?? ""} ${r.nombreAcudiente ?? ""}`
      .toLowerCase()
      .includes(filtro.toLowerCase())
  );

  const guardar = async (datos, id) => {
    await (id ? actualizarRegistro(id, datos) : crearRegistro(datos));
    await registros.recargar();
  };

  const eliminar = async (r) => {
    if (!window.confirm(`¿Eliminar el registro de ${nombreEst(r)}?`)) return;
    try {
      await eliminarRegistro(r.id);
      setError("");
      await registros.recargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const mensaje = error || registros.error;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-rose-50 text-rose-600">
            <HeartPulse size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Registro de datos</h3>
            <p className="text-sm text-slate-500">Salud y contacto de emergencia de cada niño</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Buscar niño o tipo de sangre..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="w-52 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              setRegistroEditar(null);
              setModalAbierto(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:brightness-110"
          >
            <Plus size={16} />
            Nuevo registro
          </button>
        </div>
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
              <th className="px-5 py-3 font-semibold">Estudiante</th>
              <th className="px-5 py-3 font-semibold">Sangre</th>
              <th className="px-5 py-3 font-semibold">Condiciones médicas</th>
              <th className="px-5 py-3 font-semibold">Emergencia</th>
              <th className="px-5 py-3 font-semibold">Acudiente</th>
              <th className="px-5 py-3 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {lista.map((r) => (
              <tr key={r.id} className="transition hover:bg-blue-50/40">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {iniciales(nombreEst(r))}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-800">{nombreEst(r)}</p>
                      <p className="text-xs text-slate-500">
                        {r.nivel} · {r.salon}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">
                    {r.tipoSangre}
                  </span>
                </td>
                <td className="max-w-56 px-5 py-3.5 text-slate-600">{r.condicionesMedicas || "Ninguna"}</td>
                <td className="px-5 py-3.5 text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <Phone size={14} className="text-slate-400" />
                    {r.telefonoEmergencia || "—"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  {r.nombreAcudiente} {r.apellidoAcudiente}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setRegistroEditar(r);
                        setModalAbierto(true);
                      }}
                      title="Editar"
                      aria-label={`Editar registro de ${nombreEst(r)}`}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(r)}
                      title="Eliminar"
                      aria-label={`Eliminar registro de ${nombreEst(r)}`}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {registros.cargando && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">Cargando…</p>
        )}
        {!registros.cargando && lista.length === 0 && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">
            No hay registros de datos todavía.
          </p>
        )}
      </div>

      {modalAbierto && (
        <RegistroDatosModal
          registroEditar={registroEditar}
          estudiantes={estudiantes.datos}
          onSave={guardar}
          onClose={() => setModalAbierto(false)}
        />
      )}
    </section>
  );
}