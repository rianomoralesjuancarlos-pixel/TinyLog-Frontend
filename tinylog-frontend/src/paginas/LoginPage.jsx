import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { loginSchema } from "../schemas/LoginSchema";
import { loginRequest } from "../api/auth";

const RUTA_POR_ROL = {
  directivo: "/directivo",
  docente: "/docente",
  acudiente: "/acudiente",
};

export default function LoginPage() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [mostrarPassword, setMostrarPassword] = useState(false);
  const [errores, setErrores] = useState({});
  const [errorServidor, setErrorServidor] = useState("");
  const [cargando, setCargando] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errores[name]) setErrores((prev) => ({ ...prev, [name]: "" }));
    if (errorServidor) setErrorServidor("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorServidor("");

    const validacion = loginSchema.safeParse(formData);
    if (!validacion.success) {
      const nuevosErrores = {};
      for (const issue of validacion.error.issues) {
        const campo = issue.path[0];
        if (campo && !nuevosErrores[campo]) nuevosErrores[campo] = issue.message;
      }
      setErrores(nuevosErrores);
      return;
    }

    try {
      setCargando(true);
      const respuesta = await loginRequest(formData);
      const rolCrudo =
        respuesta?.rol ||
        respuesta?.role ||
        respuesta?.usuario?.rol ||
        respuesta?.user?.rol ||
        respuesta?.usuario?.roles?.[0]?.authority ||
        respuesta?.usuario?.roles?.[0] ||
        respuesta?.user?.roles?.[0]?.authority ||
        respuesta?.user?.roles?.[0] ||
        respuesta?.roles?.[0]?.authority ||
        respuesta?.roles?.[0] ||
        respuesta?.authorities?.[0]?.authority ||
        respuesta?.authorities?.[0] ||
        "";

      const rolNormalizado = String(rolCrudo).replace(/^ROLE_/i, "").toLowerCase();
      const rutaDestino = RUTA_POR_ROL[rolNormalizado];

      if (!rutaDestino) {
        throw new Error("El backend no devolvió un rol válido para esta cuenta.");
      }

      login(respuesta);
      navigate(rutaDestino, { replace: true });
    } catch (err) {
      setErrorServidor(
        err?.response?.data?.message ||
          err?.message ||
          "Correo o contraseña incorrectos. Verifica tus datos."
      );
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-slate-950">
      <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-emerald-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 right-0 -z-10 size-[36rem] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="mx-auto grid min-h-screen max-w-7xl items-center gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8">
        <section className="mx-auto w-full max-w-xl text-white">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Volver al inicio de TinyLog">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg shadow-emerald-950/30">
              <BookOpen size={22} />
            </span>
            <span>
              <span className="block text-lg font-extrabold tracking-tight">TinyLog</span>
              <span className="block text-xs text-slate-400">Liceo Infantil Nany</span>
            </span>
          </Link>

          <div className="mt-10 sm:mt-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-semibold text-emerald-200">
              <Sparkles size={14} />
              Tu comunidad escolar, conectada
            </span>
            <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Bienvenido de nuevo.
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-slate-300">
              Accede a las herramientas que acompañan cada día del jardín: asistencia, calendario y comunicación.
            </p>
          </div>

          <div className="mt-9 hidden gap-3 sm:grid sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <ShieldCheck size={20} className="text-emerald-300" />
              <p className="mt-3 text-sm font-semibold">Acceso seguro</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">Cada usuario ve las funciones de su rol.</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
              <BookOpen size={20} className="text-cyan-300" />
              <p className="mt-3 text-sm font-semibold">Todo en un lugar</p>
              <p className="mt-1 text-xs leading-5 text-slate-400">Información escolar organizada y clara.</p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-md rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_35px_100px_-35px_rgba(0,0,0,0.65)] sm:p-9">
          <div className="mb-7">
            <div className="mb-5 flex size-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <ShieldCheck size={23} />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Portal TinyLog</p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-950">Iniciar sesión</h2>
            <p className="mt-1 text-sm text-slate-500">Ingresa tus credenciales para continuar.</p>
          </div>

          {location.state?.mensaje && (
            <div role="status" className="mb-5 flex gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800">
              <ShieldCheck size={18} className="mt-0.5 shrink-0" />
              <span>{location.state.mensaje}</span>
            </div>
          )}

          {errorServidor && (
            <div role="alert" className="mb-5 flex gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{errorServidor}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                Correo electrónico
              </label>
              <div className={`mt-1.5 flex items-center gap-3 rounded-xl border bg-white px-3.5 transition focus-within:ring-4 ${
                errores.email
                  ? "border-red-300 focus-within:border-red-400 focus-within:ring-red-100"
                  : "border-slate-200 focus-within:border-emerald-500 focus-within:ring-emerald-100"
              }`}>
                <Mail size={17} className="shrink-0 text-slate-400" />
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="tu@liceonany.edu.co"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </div>
              {errores.email && <p className="mt-1.5 text-xs font-medium text-red-600">{errores.email}</p>}
            </div>

            <div>
              <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                Contraseña
              </label>
              <div className={`mt-1.5 flex items-center gap-3 rounded-xl border bg-white px-3.5 transition focus-within:ring-4 ${
                errores.password
                  ? "border-red-300 focus-within:border-red-400 focus-within:ring-red-100"
                  : "border-slate-200 focus-within:border-emerald-500 focus-within:ring-emerald-100"
              }`}>
                <Lock size={17} className="shrink-0 text-slate-400" />
                <input
                  id="password"
                  type={mostrarPassword ? "text" : "password"}
                  name="password"
                  placeholder="Ingresa tu contraseña"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  className="min-w-0 flex-1 bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
                <button
                  type="button"
                  onClick={() => setMostrarPassword((prev) => !prev)}
                  aria-label={mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                  className="rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                >
                  {mostrarPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errores.password && <p className="mt-1.5 text-xs font-medium text-red-600">{errores.password}</p>}
            </div>

            <button
              type="submit"
              disabled={cargando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {cargando ? "Ingresando..." : "Entrar a TinyLog"}
              {!cargando && <ArrowRight size={17} />}
            </button>
          </form>

          <div className="mt-6 border-t border-slate-100 pt-5 text-center">
            <p className="text-sm text-slate-500">
              ¿Aún no tienes cuenta?{" "}
              <Link to="/registro" className="font-bold text-emerald-700 hover:text-emerald-800">
                Regístrate
              </Link>
            </p>
            <Link to="/" className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-800">
              <ArrowLeft size={14} /> Volver al inicio
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
