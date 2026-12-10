import { useEffect, useState } from "react";
import { CalendarDays, X } from "lucide-react";

const EVENTO_VACIO = {
  titulo: "",
  fecha: "",
  tipo: "Actividad Escolar",
  descripcion: "",
};

export default function EventoModal({ isOpen, onClose, onSave, eventoEditar }) {
  const [form, setForm] = useState(EVENTO_VACIO);

  useEffect(() => {
    setForm(eventoEditar || EVENTO_VACIO);
  }, [eventoEditar, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.titulo.trim() || !form.fecha) return;
    onSave(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="evento-modal-title"
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[28px] border border-white/70 bg-white p-5 shadow-2xl sm:p-7"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CalendarDays size={21} />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">Calendario</p>
              <h2 id="evento-modal-title" className="mt-1 text-lg font-bold text-slate-900">
                {eventoEditar ? "Editar evento" : "Nuevo evento institucional"}
              </h2>
            </div>
          </div>
          <button type="button" onClick={onClose} aria-label="Cerrar modal" className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700">
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold text-slate-700">
            Título del evento
            <input
              type="text"
              name="titulo"
              value={form.titulo}
              onChange={handleChange}
              placeholder="Ej. Reunión de padres"
              className="campo"
              required
            />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Fecha
            <input type="date" name="fecha" value={form.fecha} onChange={handleChange} className="campo" required />
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Tipo de evento
            <select name="tipo" value={form.tipo} onChange={handleChange} className="campo">
              <option value="Actividad Escolar">Actividad Escolar</option>
              <option value="Reunión Acudientes">Reunión Acudientes</option>
              <option value="Festivo / Cierre">Festivo / Cierre</option>
            </select>
          </label>

          <label className="block text-sm font-semibold text-slate-700">
            Descripción
            <textarea
              name="descripcion"
              rows={3}
              value={form.descripcion}
              onChange={handleChange}
              placeholder="Detalles breves del evento..."
              className="campo resize-y"
            />
          </label>

          <div className="flex justify-end gap-2 border-t border-slate-100 pt-4">
            <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50">
              Cancelar
            </button>
            <button type="submit" className="rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-800">
              Guardar evento
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
