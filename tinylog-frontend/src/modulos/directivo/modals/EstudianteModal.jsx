import { useEffect, useState } from "react";
import { GraduationCap, X } from "lucide-react";

const FORM_VACIO = {
  nombre: "",
  documento: "",
  grado: "Párvulos",
  acudiente: "",
  estado: "Activo",
};

export default function EstudianteModal({ isOpen, onClose, onSave, estudianteEditar }) {
  const [form, setForm] = useState(FORM_VACIO);

  useEffect(() => {
    setForm(estudianteEditar || FORM_VACIO);
  }, [estudianteEditar, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.acudiente.trim()) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="estudiante-modal-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-white/70 bg-white p-5 shadow-2xl sm:p-7"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <GraduationCap size={22} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Estudiantes</p>
              <h2 id="estudiante-modal-title" className="mt-1 text-lg font-bold text-slate-900">
                {estudianteEditar ? "Editar estudiante" : "Matricular estudiante"}
              </h2>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar modal" className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-slate-700">
            Nombre completo del niño/a
            <input
              type="text"
              name="nombre"
              value={form.nombre}
              onChange={handleChange}
              placeholder="Ej. Valentina López"
              className="campo"
              required
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Registro civil / Documento
            <input
              type="text"
              name="documento"
              value={form.documento}
              onChange={handleChange}
              placeholder="Ej. RC-1029384756"
              className="campo"
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Nivel / Grado
            <select name="grado" value={form.grado} onChange={handleChange} className="campo">
              <option value="Párvulos">Párvulos</option>
              <option value="Prejardín">Prejardín</option>
              <option value="Jardín">Jardín</option>
            </select>
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Acudiente responsable
            <input
              type="text"
              name="acudiente"
              value={form.acudiente}
              onChange={handleChange}
              placeholder="Nombre del acudiente"
              className="campo"
              required
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
              Cancelar
            </button>
            <button type="submit" className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-800">
              Guardar
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
