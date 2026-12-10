import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu as MenuIcon, X } from "lucide-react";

const enlaces = [
  { href: "#inicio", texto: "Inicio" },
  { href: "#servicios", texto: "Funciones" },
  { href: "#equipo", texto: "Quiénes usan TinyLog" },
  { href: "#contacto", texto: "Contacto" },
];

export default function Menu() {
  const [abierto, setAbierto] = useState(false);

  return (
    <nav className="flex items-center gap-3">
      <ul className="hidden items-center gap-7 lg:flex">
        {enlaces.map((enlace) => (
          <li key={enlace.href}>
            <a href={enlace.href} className="text-sm font-semibold text-slate-600 transition-colors hover:text-emerald-700">
              {enlace.texto}
            </a>
          </li>
        ))}
      </ul>
      <Link
        to="/login"
        className="hidden items-center rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-800/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 sm:inline-flex"
      >
        Iniciar sesión
      </Link>
      <button
        type="button"
        aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={abierto}
        onClick={() => setAbierto((actual) => !actual)}
        className="flex size-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-50 lg:hidden"
      >
        {abierto ? <X size={20} /> : <MenuIcon size={20} />}
      </button>
      {abierto && (
        <div className="absolute inset-x-0 top-full border-t border-slate-200 bg-white p-4 shadow-xl lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col gap-1">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <a
                  href={enlace.href}
                  onClick={() => setAbierto(false)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                >
                  {enlace.texto}
                </a>
              </li>
            ))}
            <li className="pt-2 sm:hidden">
              <Link
                to="/login"
                onClick={() => setAbierto(false)}
                className="block rounded-xl bg-emerald-700 px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                Iniciar sesión
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}