import { X } from "lucide-react";

const ENTRADA =
  "mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100";
const ETIQUETA = "block text-sm font-medium text-slate-700";

export function Ventana({ titulo, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={titulo}
    >
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">{titulo}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function Aviso({ children }) {
  return (
    <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
      {children}
    </p>
  );
}

export function Campo({ label, ...props }) {
  return (
    <label className={ETIQUETA}>
      {label}
      <input className={ENTRADA} {...props} />
    </label>
  );
}

export function Lista({ label, opciones, ...props }) {
  return (
    <label className={ETIQUETA}>
      {label}
      <select className={ENTRADA} {...props}>
        <option value="">Selecciona…</option>
        {opciones.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Area({ label, ...props }) {
  return (
    <label className={ETIQUETA}>
      {label}
      <textarea rows={3} className={ENTRADA} {...props} />
    </label>
  );
}

export function Botones({ enviando, onClose, textoGuardar = "Guardar" }) {
  return (
    <div className="flex justify-end gap-3 pt-2">
      <button
        type="button"
        onClick={onClose}
        className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
      >
        Cancelar
      </button>
      <button
        disabled={enviando}
        className="rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:brightness-110 disabled:opacity-50"
      >
        {enviando ? "Guardando…" : textoGuardar}
      </button>
    </div>
  );
}