import { useState } from "react";
import {
  CheckCircle2,
  GraduationCap,
  Layers3,
  Mail,
  Search,
  UserCheck,
  Users,
  X,
} from "lucide-react";

const DOCENTES_INICIALES = [
  { id: 1, nombre: "Camila Ruiz", correo: "camila.ruiz@liceonany.edu.co", grupo: "Párvulos", estado: "Activo" },
  { id: 2, nombre: "Diana Herrera", correo: "diana.herrera@liceonany.edu.co", grupo: "Prejardín", estado: "Activo" },
  { id: 3, nombre: "Paola Méndez", correo: "paola.mendez@liceonany.edu.co", grupo: "Jardín", estado: "Activo" },
];

const normalizar = (valor = "") =>
  String(valor)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

function Avatar({ nombre }) {
  return (
    <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-100 to-teal-100 text-sm font-bold text-emerald-800 ring-1 ring-emerald-100">
      {iniciales(nombre)}
    </div>
  );
}

function Estado({ estado }) {
  const activo = normalizar(estado) === "activo";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
        activo ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
      }`}
    >
      <span className={`size-1.5 rounded-full ${activo ? "bg-emerald-500" : "bg-slate-400"}`} />
      {estado || "Sin estado"}
    </span>
  );
}

export default function Docentes() {
  const [docentes] = useState(DOCENTES_INICIALES);
  const [filtro, setFiltro] = useState("");

  const consulta = normalizar(filtro.trim());
  const lista = docentes.filter((docente) =>
    normalizar(`${docente.nombre} ${docente.grupo} ${docente.correo}`).includes(consulta)
  );
  const activos = docentes.filter((docente) => normalizar(docente.estado) === "activo").length;
  const grupos = new Set(docentes.map((docente) => docente.grupo)).size;

  const resumenes = [
    { etiqueta: "Docentes registrados", valor: docentes.length, Icono: Users, color: "bg-emerald-50 text-emerald-700" },
    { etiqueta: "Personal activo", valor: activos, Icono: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
    { etiqueta: "Grupos asignados", valor: grupos, Icono: Layers3, color: "bg-teal-50 text-teal-700" },
  ];

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="relative isolate overflow-hidden bg-linear-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-7 text-white sm:px-8 sm:py-8">
        <div aria-hidden="true" className="absolute -right-12 -top-24 -z-10 size-72 rounded-full border border-white/10" />
        <div aria-hidden="true" className="absolute -bottom-36 right-24 -z-10 size-64 rounded-full bg-emerald-500/10 blur-3xl" />

        <div className="relative flex flex-wrap items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/10 shadow-inner shadow-white/10">
              <GraduationCap size={27} />
            </div>
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                Gestión académica
              </p>
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Equipo docente</h2>
              <p className="mt-1 text-sm text-slate-300">
                Consulta el personal y los grupos asignados.
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
            <span className="flex size-9 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
              <UserCheck size={19} />
            </span>
            <div>
              <p className="text-xs text-slate-300">Equipo activo</p>
              <p className="text-sm font-bold">
                {activos} {activos === 1 ? "docente" : "docentes"}
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="grid gap-3 border-b border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-3 sm:p-5">
        {resumenes.map(({ etiqueta, valor, Icono, color }) => (
          <div key={etiqueta} className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-900/[0.02]">
            <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${color}`}>
              <Icono size={19} />
            </span>
            <div>
              <p className="text-xl font-bold leading-none text-slate-900">{valor}</p>
              <p className="mt-1.5 text-xs font-medium text-slate-500">{etiqueta}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="text-sm font-semibold text-slate-800" aria-live="polite">
            {lista.length} {lista.length === 1 ? "resultado" : "resultados"}
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Busca por nombre, correo o grupo.</p>
        </div>

        <label className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 transition focus-within:border-emerald-400 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100 sm:max-w-sm">
          <Search size={17} className="shrink-0 text-slate-400" />
          <input
            type="search"
            aria-label="Buscar docentes por nombre, correo o grupo"
            placeholder="Buscar docentes..."
            value={filtro}
            onChange={(evento) => setFiltro(evento.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          {filtro && (
            <button
              type="button"
              onClick={() => setFiltro("")}
              aria-label="Limpiar búsqueda"
              className="rounded-md p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
            >
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      {lista.length > 0 ? (
        <>
          <div className="divide-y divide-slate-100 px-4 pb-4 md:hidden">
            {lista.map((docente) => (
              <article key={docente.id} className="flex items-start gap-3 py-4">
                <Avatar nombre={docente.nombre} />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">{docente.nombre}</h3>
                    <Estado estado={docente.estado} />
                  </div>
                  <a
                    href={`mailto:${docente.correo}`}
                    className="mt-1 inline-flex max-w-full items-center gap-1.5 truncate text-sm text-slate-500 transition hover:text-emerald-700"
                  >
                    <Mail size={14} className="shrink-0" />
                    <span className="truncate">{docente.correo}</span>
                  </a>
                  <p className="mt-2 inline-flex rounded-lg bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                    {docente.grupo}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto px-5 pb-5 md:block sm:px-6">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Docente</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Correo institucional</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Grupo asignado</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Estado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lista.map((docente) => (
                  <tr key={docente.id} className="transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <Avatar nombre={docente.nombre} />
                        <span className="font-semibold text-slate-800">{docente.nombre}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <a
                        href={`mailto:${docente.correo}`}
                        className="inline-flex items-center gap-2 text-slate-600 transition hover:text-emerald-700"
                      >
                        <Mail size={15} className="text-slate-400" />
                        {docente.correo}
                      </a>
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-lg bg-teal-50 px-2.5 py-1.5 text-xs font-semibold text-teal-800">
                        {docente.grupo}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Estado estado={docente.estado} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="px-5 py-14 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Search size={21} />
          </span>
          <p className="mt-4 font-semibold text-slate-800">No encontramos docentes</p>
          <p className="mt-1 text-sm text-slate-500">
            Prueba con otro nombre, correo o grupo.
          </p>
          <button
            type="button"
            onClick={() => setFiltro("")}
            className="mt-4 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800"
          >
            Limpiar búsqueda
          </button>
        </div>
      )}
    </section>
  );
}
