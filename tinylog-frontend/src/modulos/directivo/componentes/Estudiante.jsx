import { useState } from "react";
import { GraduationCap, Plus, Pencil, Trash2, Search } from "lucide-react";
import { listarAcudientes } from "../../../api/acudientes";
import { listarDocentes } from "../../../api/docentes";
import {
  actualizarEstudiante,
  crearEstudiante,
  eliminarEstudiante,
  listarEstudiantes,
} from "../../../api/estudiantes";
import { useLista } from "../hooks/useLista";
import EstudianteModal from "../modals/EstudianteModal";

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export default function Estudiantes() {
  const estudiantes = useLista(listarEstudiantes);
  const acudientes = useLista(listarAcudientes);
  const docentes = useLista(listarDocentes);
  const [busqueda, setBusqueda] = useState("");
  const [modalAbierto, setModalAbierto] = useState(false);
  const [estudianteEditar, setEstudianteEditar] = useState(null);
  const [error, setError] = useState("");

  const nombreAcudiente = (id) => {
    const a = acudientes.datos.find((x) => x.id === id);
    return a ? `${a.nomb} ${a.apell}` : "—";
  };

  const nombreDocente = (id) => {
    const docente = docentes.datos.find((item) => item.id === id);
    return docente ? `${docente.nomb} ${docente.apell}` : "Sin asignar";
  };

  const lista = estudiantes.datos.filter((e) =>
    `${e.nombre} ${e.apellido} ${e.nivel} ${e.salon}`.toLowerCase().includes(busqueda.toLowerCase())
  );

  const abrirNuevo = () => {
    setEstudianteEditar(null);
    setModalAbierto(true);
  };

  const abrirEditar = (est) => {
    setEstudianteEditar(est);
    setModalAbierto(true);
  };

  const guardar = async (datos, id) => {
    await (id ? actualizarEstudiante(id, datos) : crearEstudiante(datos));
    await estudiantes.recargar();
  };

  const eliminar = async (est) => {
    if (!window.confirm(`¿Eliminar a ${est.nombre} ${est.apellido}?`)) return;
    try {
      await eliminarEstudiante(est.id);
      setError("");
      await estudiantes.recargar();
    } catch (err) {
      setError(err.message);
    }
  };

  const mensaje = error || estudiantes.error || acudientes.error || docentes.error;

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <GraduationCap size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Estudiantes matriculados</h3>
            <p className="text-sm text-slate-500">
              {lista.length} {lista.length === 1 ? "registro" : "registros"}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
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
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:brightness-110"
          >
            <Plus size={16} />
            Matricular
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
              <th className="px-5 py-3 font-semibold">Nombre</th>
              <th className="px-5 py-3 font-semibold">Nivel</th>
              <th className="px-5 py-3 font-semibold">Salón</th>
              <th className="px-5 py-3 font-semibold">Acudiente</th>
              <th className="px-5 py-3 font-semibold">Docente</th>
              <th className="px-5 py-3 text-right font-semibold">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {lista.map((est) => (
              <tr key={est.id} className="transition hover:bg-blue-50/40">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                      {iniciales(`${est.nombre} ${est.apellido}`)}
                    </div>
                    <span className="font-semibold text-slate-800">
                      {est.nombre} {est.apellido}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                    {est.nivel}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-600">{est.salon}</td>
                <td className="px-5 py-3.5 text-slate-600">{nombreAcudiente(est.acudienteId)}</td>
                <td className="px-5 py-3.5 text-slate-600">{nombreDocente(est.docenteId)}</td>
                <td className="px-5 py-3.5">
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => abrirEditar(est)}
                      title="Editar"
                      aria-label={`Editar ${est.nombre}`}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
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

        {estudiantes.cargando && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">Cargando…</p>
        )}
        {!estudiantes.cargando && lista.length === 0 && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">
            No hay estudiantes para mostrar.
          </p>
        )}
      </div>

      {modalAbierto && (
        <EstudianteModal
          estudianteEditar={estudianteEditar}
          acudientes={acudientes.datos}
          docentes={docentes.datos}
          onSave={guardar}
          onClose={() => setModalAbierto(false)}
        />
      )}
    </section>
  );
}