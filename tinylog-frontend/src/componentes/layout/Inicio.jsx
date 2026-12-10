import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function Inicio() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-linear-to-br from-emerald-50 via-white to-cyan-50">
      <div aria-hidden="true" className="absolute -left-32 top-12 -z-10 size-96 rounded-full bg-emerald-200/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-36 bottom-0 -z-10 size-96 rounded-full bg-cyan-200/30 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-2 text-xs font-bold uppercase tracking-[0.12em] text-emerald-800 shadow-sm">
            <Sparkles size={15} className="text-emerald-600" />
            Una comunidad escolar conectada
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
            La vida escolar,{" "}
            <span className="bg-linear-to-r from-emerald-700 to-teal-500 bg-clip-text text-transparent">
              en armonía.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 sm:text-lg sm:leading-8">
            TinyLog reúne asistencia, calendario y comunicación para que directivos, docentes y
            acudientes acompañen cada día desde un solo lugar.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/registro"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-800/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Crear cuenta
              <ArrowRight size={17} />
            </Link>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50"
            >
              Conocer TinyLog
            </a>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600">
            <span className="inline-flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" /> Asistencia diaria</span>
            <span className="inline-flex items-center gap-2"><ShieldCheck size={16} className="text-emerald-600" /> Acceso por roles</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="absolute -inset-4 rounded-[34px] bg-linear-to-br from-emerald-200/60 to-cyan-100/70 blur-2xl" />
          <div className="relative overflow-hidden rounded-[28px] border border-white/80 bg-white p-5 shadow-[0_35px_90px_-40px_rgba(15,23,42,0.35)] sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                  <GraduationCap size={23} />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Liceo Infantil Nany</p>
                  <p className="text-xs text-slate-500">Espacio escolar</p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                TinyLog
              </span>
            </div>
            <div className="py-6">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-400">Todo conectado</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Más tiempo para aprender.
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Menos tareas dispersas. Más claridad para toda la comunidad educativa.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-4">
                <CalendarCheck2 size={20} className="text-emerald-700" />
                <p className="mt-3 text-sm font-bold text-slate-800">Asistencia y novedades</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Registros y justificaciones en un mismo flujo.</p>
              </div>
              <div className="rounded-2xl border border-cyan-100 bg-cyan-50/70 p-4">
                <GraduationCap size={20} className="text-cyan-700" />
                <p className="mt-3 text-sm font-bold text-slate-800">Comunidad informada</p>
                <p className="mt-1 text-xs leading-5 text-slate-500">Calendario y herramientas para cada rol.</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-3 rounded-2xl bg-slate-950 px-4 py-3.5 text-white">
              <span className="flex size-9 items-center justify-center rounded-xl bg-white/10 text-emerald-300">
                <ShieldCheck size={18} />
              </span>
              <p className="text-xs leading-5 text-slate-300">
                Un acceso claro y seguro para cada integrante del jardín.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}