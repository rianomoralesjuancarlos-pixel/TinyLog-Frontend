import { useState } from "react";
import { UserCheck, Search, Mail, Phone } from "lucide-react";
import { listarDocentes } from "../../../api/docentes";
import { useLista } from "../hooks/useLista";

const iniciales = (nombre = "") =>
  nombre.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

export default function Docentes() {
  const docentes = useLista(listarDocentes);
  const [filtro, setFiltro] = useState("");

  const lista = docentes.datos.filter((d) =>
    `${d.nomb} ${d.apell} ${d.cargo} ${d.correoInstitucional}`.toLowerCase().includes(filtro.toLowerCase())
  );

  return (
    <section className="rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 p-5">
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
            <UserCheck size={22} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">Docentes del jardín</h3>
            <p className="text-sm text-slate-500">
              {lista.length} {lista.length === 1 ? "docente" : "docentes"}
            </p>
          </div>
        </div>

        <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 transition focus-within:border-blue-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-blue-100">
          <Search size={16} className="text-slate-400" />
          <input
            type="text"
            placeholder="Buscar docente o cargo..."
            value={filtro}
            onChange={(e) => setFiltro(e.target.value)}
            className="w-52 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />
        </label>
      </div>

      {docentes.error && (
        <p role="alert" className="mx-5 mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {docentes.error}
        </p>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <th className="px-5 py-3 font-semibold">Nombre</th>
              <th className="px-5 py-3 font-semibold">Correo institucional</th>
              <th className="px-5 py-3 font-semibold">Teléfono</th>
              <th className="px-5 py-3 font-semibold">Cargo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {lista.map((d) => (
              <tr key={d.id} className="transition hover:bg-blue-50/40">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                      {iniciales(`${d.nomb} ${d.apell}`)}
                    </div>
                    <span className="font-semibold text-slate-800">
                      {d.nomb} {d.apell}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <Mail size={14} className="text-slate-400" />
                    {d.correoInstitucional || "—"}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-slate-600">
                  <span className="inline-flex items-center gap-2">
                    <Phone size={14} className="text-slate-400" />
                    {d.tele || "—"}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                    {d.cargo || "Docente"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {docentes.cargando && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">Cargando…</p>
        )}
        {!docentes.cargando && lista.length === 0 && (
          <p className="px-5 py-12 text-center text-sm text-slate-500">
            No se encontraron docentes.
          </p>
        )}
      </div>
    </section>
  );
}
