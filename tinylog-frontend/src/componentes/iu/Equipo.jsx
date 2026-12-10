import { GraduationCap, School, UsersRound } from "lucide-react";

const roles = [
  {
    icono: School,
    nombre: "Directivos",
    texto: "Administran el calendario escolar y consultan los reportes de asistencia de toda la institución.",
    tono: "bg-emerald-50 text-emerald-700",
  },
  {
    icono: GraduationCap,
    nombre: "Docentes",
    texto: "Registran la asistencia de sus estudiantes y revisan las justificaciones enviadas por los acudientes.",
    tono: "bg-sky-50 text-sky-700",
  },
  {
    icono: UsersRound,
    nombre: "Acudientes",
    texto: "Envían justificaciones cuando su hijo falta y consultan el calendario escolar.",
    tono: "bg-violet-50 text-violet-700",
  },
];

export default function Equipo() {
  return (
    <section id="equipo" className="bg-linear-to-br from-emerald-50 via-teal-50/60 to-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Hecho para acompañar</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Una comunidad, conectada</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Cada persona entra con su cuenta y ve solo lo que le corresponde.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {roles.map(({ icono: Icono, nombre, texto, tono }) => (
            <article key={nombre} className="rounded-3xl border border-white bg-white/90 p-7 shadow-lg shadow-slate-900/[0.04] transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8">
              <div className={`mb-6 flex size-14 items-center justify-center rounded-2xl ${tono}`}>
                <Icono size={26} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">{nombre}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}