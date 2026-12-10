import { useState } from "react";
import { Heart, Phone, Search, Users, X } from "lucide-react";

const ACUDIENTES_INICIALES = [
  { id: 1, nombre: "Andrea Morales", parentesco: "Madre", telefono: "310 456 7890", ninos: "Mateo Riaño" },
  { id: 2, nombre: "Laura Gómez", parentesco: "Madre", telefono: "315 987 6543", ninos: "Sofía Gómez" },
  { id: 3, nombre: "Ana Torres", parentesco: "Abuela", telefono: "320 112 2334", ninos: "Samuel Torres" },
];

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((parte) => parte[0]).join("").toUpperCase();

const normalizar = (valor = "") =>
  String(valor).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function Acudientes() {
  const [acudientes] = useState(ACUDIENTES_INICIALES);
  const [filtro, setFiltro] = useState("");

  const consulta = normalizar(filtro.trim());
  const lista = acudientes.filter((acudiente) =>
    normalizar(`${acudiente.nombre} ${acudiente.ninos} ${acudiente.parentesco} ${acudiente.telefono}`).includes(consulta)
  );

  return (
    <section className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_70px_-45px_rgba(15,23,42,0.35)]">
      <header className="flex flex-col gap-5 bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 px-6 py-6 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-4">
          <span className="flex size-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
            <Users size={23} />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">Comunidad familiar</p>
            <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">Acudientes registrados</h2>
            <p className="mt-1 text-sm text-emerald-100/75">{acudientes.length} personas vinculadas al jardín</p>
          </div>
        </div>
        <div className="flex items-center gap-3 self-start rounded-2xl border border-white/15 bg-white/10 px-4 py-3 sm:self-auto">
          <Heart size={18} className="text-rose-200" />
          <span className="text-sm font-semibold">Acompañamiento cercano</span>
        </div>
      </header>

      <div className="flex flex-col gap-3 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm text-slate-500" aria-live="polite">
          Mostrando <span className="font-bold text-slate-800">{lista.length}</span>{" "}
          {lista.length === 1 ? "acudiente" : "acudientes"}
        </p>
        <label className="flex w-full items-center gap-2.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 transition focus-within:border-emerald-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100 sm:max-w-sm">
          <Search size={16} className="shrink-0 text-slate-400" />
          <input
            type="search"
            aria-label="Buscar acudiente o estudiante"
            placeholder="Buscar acudiente o estudiante..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
          {filtro && (
            <button type="button" onClick={() => setFiltro("")} aria-label="Limpiar búsqueda" className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700">
              <X size={15} />
            </button>
          )}
        </label>
      </div>

      {lista.length > 0 ? (
        <>
          <div className="divide-y divide-slate-100 px-4 pb-4 md:hidden">
            {lista.map((acudiente) => (
              <article key={acudiente.id} className="flex items-start gap-3 py-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-sm font-bold text-emerald-800">
                  {iniciales(acudiente.nombre)}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-semibold text-slate-900">{acudiente.nombre}</h3>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">{acudiente.parentesco}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{acudiente.ninos}</p>
                  <a href={`tel:${acudiente.telefono.replace(/\s/g, "")}`} className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-emerald-800">
                    <Phone size={13} /> {acudiente.telefono}
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="hidden overflow-x-auto px-5 pb-5 md:block sm:px-6">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-y border-slate-100 bg-slate-50/80 text-[11px] uppercase tracking-[0.12em] text-slate-500">
                  <th scope="col" className="px-4 py-3 font-semibold">Acudiente</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Parentesco</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Teléfono</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Estudiante a cargo</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {lista.map((acudiente) => (
                  <tr key={acudiente.id} className="transition-colors hover:bg-emerald-50/40">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-xs font-bold text-emerald-800">
                          {iniciales(acudiente.nombre)}
                        </span>
                        <span className="font-semibold text-slate-800">{acudiente.nombre}</span>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">{acudiente.parentesco}</span>
                    </td>
                    <td className="px-4 py-4">
                      <a href={`tel:${acudiente.telefono.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 text-slate-600 hover:text-emerald-800">
                        <Phone size={15} className="text-slate-400" /> {acudiente.telefono}
                      </a>
                    </td>
                    <td className="px-4 py-4 font-medium text-slate-700">{acudiente.ninos}</td>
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
          <p className="mt-4 font-semibold text-slate-800">No encontramos acudientes</p>
          <p className="mt-1 text-sm text-slate-500">Prueba con otro nombre, parentesco o estudiante.</p>
          <button type="button" onClick={() => setFiltro("")} className="mt-4 text-sm font-semibold text-emerald-700 hover:text-emerald-800">
            Limpiar búsqueda
          </button>
        </div>
      )}
    </section>
  );
}
