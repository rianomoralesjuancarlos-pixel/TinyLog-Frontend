import { BookOpen, Mail } from "lucide-react";

const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-white sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                <BookOpen size={20} />
              </div>
              <h3 className="text-lg font-extrabold tracking-tight">TinyLog</h3>
            </div>
            <p className="max-w-sm text-sm leading-6 text-slate-400">
              Control de asistencia escolar para directivos, docentes y acudientes.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">Enlaces rápidos</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li><a href="#inicio" className="transition-colors hover:text-emerald-300">Inicio</a></li>
              <li><a href="#servicios" className="transition-colors hover:text-emerald-300">Funciones</a></li>
              <li><a href="#equipo" className="transition-colors hover:text-emerald-300">Quiénes usan TinyLog</a></li>
              <li><a href="#contacto" className="transition-colors hover:text-emerald-300">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">Contacto</h4>
            <a href="mailto:info@tinylog.com" className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-emerald-300">
              <Mail className="size-4 text-emerald-400" /> info@tinylog.com
            </a>
            <p className="mt-3 text-sm text-slate-400">Liceo Infantil Nany</p>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} TinyLog. Todos los derechos reservados.</p>
          <p>Una comunidad escolar más conectada.</p>
        </div>
      </div>
    </footer>
  );
}