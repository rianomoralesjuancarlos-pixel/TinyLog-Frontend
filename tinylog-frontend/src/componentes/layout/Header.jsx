import { BookOpen, Clock, Phone } from "lucide-react";
import Menu from "./menu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-sm shadow-slate-900/[0.03] backdrop-blur-xl">
      <div className="hidden border-b border-emerald-900/10 bg-emerald-950 text-emerald-50 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2 text-xs font-medium lg:px-8">
          <div className="flex items-center gap-2">
            <Phone className="size-3.5 text-emerald-300" />
            <span>Atención: (555) 123-4567</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-100/80">
            <Clock className="size-3.5 text-emerald-300" />
            <span>Lun - Vie · 7:00 AM - 4:00 PM</span>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#inicio" className="flex shrink-0 items-center gap-3" aria-label="TinyLog, inicio">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-700 text-white shadow-lg shadow-emerald-700/20">
            <BookOpen size={22} />
          </div>
          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-slate-900">TinyLog</h1>
            <p className="text-[11px] font-medium text-slate-500">Control escolar, más simple</p>
          </div>
        </a>
        <Menu />
      </div>
    </header>
  );
}