import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BookOpen, CalendarDays, ClipboardCheck, FileCheck2, LogOut } from "lucide-react";
import { useAuth } from "../../../context/AuthContext";
import JustificacionesDocente from "./JustificacionesDocente";
import CalendarioDocente from "./CalendarioDocente";
import AsistenciaDocente from "./AsistenciaDocente";

const TABS = [
  { id: "asistencia", label: "Asistencia", icon: ClipboardCheck, vista: AsistenciaDocente },
  { id: "justificaciones", label: "Justificaciones", icon: FileCheck2, vista: JustificacionesDocente },
  { id: "calendario", label: "Calendario", icon: CalendarDays, vista: CalendarioDocente },
];

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

export default function PanelDocente() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const [tabActiva, setTabActiva] = useState("asistencia");
  const nombre = user?.nombreCompleto || user?.nombre || user?.email || user?.user || "Docente";
  const Vista = TABS.find((tab) => tab.id === tabActiva)?.vista || AsistenciaDocente;

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-white to-emerald-50/70">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-500 to-teal-700 text-white"><BookOpen size={22} /></div>
            <div><h1 className="text-lg font-bold text-slate-900">TinyLog</h1><p className="text-xs text-slate-500">Liceo Infantil Nany · Portal Docente</p></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block"><p className="text-sm font-semibold text-slate-800">{nombre}</p><p className="text-xs font-medium text-emerald-700">{role || "Docente"}</p></div>
            <div className="flex size-10 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-800">{iniciales(nombre)}</div>
            <button type="button" onClick={() => { logout(); navigate("/login"); }} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600"><LogOut size={16} /><span className="hidden sm:inline">Salir</span></button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="mb-6"><h2 className="text-2xl font-bold text-slate-900">Hola, {nombre.split(" ")[0]} 👋</h2><p className="mt-1 text-sm text-slate-500">Toma asistencia, revisa justificaciones y consulta el calendario.</p></div>
        <nav aria-label="Secciones del panel docente" className="mb-6 -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <div className="inline-flex gap-1 rounded-2xl border border-slate-200/80 bg-white p-1.5">
            {TABS.map(({ id, label, icon: Icono }) => (
              <button key={id} type="button" onClick={() => setTabActiva(id)} aria-pressed={tabActiva === id}
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold ${tabActiva === id ? "bg-emerald-700 text-white" : "text-slate-600 hover:bg-emerald-50"}`}>
                <Icono size={16} />{label}
              </button>
            ))}
          </div>
        </nav>
        <Vista />
      </main>
    </div>
  );
}
