import { useState } from "react";
import { GraduationCap, Plus, Pencil, Trash2, Search } from "lucide-react";
import { useEstudiantes } from "../hooks/UseEstudiantes";
import EstudianteModal from "../modals/EstudianteModal";

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export default function Estudiantes() {
  const {
    estudiantes,
    busqueda,
    setBusqueda,
    guardarEstudiante,
    eliminarEstudiante,
  } = useEstudiantes();

  const [modalAbierto, setModalAbierto] = useState(false);
  const [estudianteEditar, setEstudianteEditar] = useState(null);

  const abrirNuevo = () => {
    setEstudianteEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (est) => {
    setEstudianteEditar(est);
    setModalAbierto(true);
  };

  const eliminar = (est) => {
    if (window.confirm(`¿Eliminar a ${est.nombre}?`)) eliminarEstudiante(est.id);
  };

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
            <GraduationCap size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Estudiantes matriculados</h3>
            <p className="text-sm text-slate-500">
              {estudiantes.length} {estudiantes.length === 1 ? "registro" : "registros"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label           className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Buscar niño o grado..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-44 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
            />
          </label>
          <button
            type="button"
            onClick={abrirNuevo}
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-emerald-600 to-teal-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-700/25 transition hover:brightness-110"
          >
            <Plus size={16} />
            Matricular
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-semibold">Nombre</th>
              <th className="px-5 py-3 font-semibold">Documento</th>
              <th className="px-5 py-3 font-semibold">Grado</th>
              <th className="px-5 py-3 font-semibold">Acudiente</th>
              <th className="px-5 py-3 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {estudiantes.map((est) => (
              <tr key={est.id} className="transition hover:bg-emerald-50/40">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-800">
                      {iniciales(est.nombre)}
                    </div>
                    <span className="font-semibold text-slate-800">{est.nombre}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-600">{est.documento || "—"}</td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                    {est.grado}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-600">{est.acudiente}</td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => abrirEditar(est)}
                      title="Editar"
                      aria-label={`Editar ${est.nombre}`}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      type="button"
                      onClick={() => eliminar(est)}
                      title="Eliminar"
                      aria-label={`Eliminar ${est.nombre}`}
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

        {estudiantes.length === 0 && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">
            No hay estudiantes para mostrar.
          </p>
        )}
      </div>

      <EstudianteModal
        isOpen={modalAbierto}
        onClose={() => setModalAbierto(false)}
        onSave={guardarEstudiante}
        estudianteEditar={estudianteEditar}
      />
    </section>
  );
}