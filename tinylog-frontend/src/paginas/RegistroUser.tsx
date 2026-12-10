import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { getCiudades } from "../api/ciudad";
import { getBarrios } from "../api/barrio";

// Puerto donde corre Spring Boot (por defecto 8080)
const API_BASE = "http://localhost:8080/api";

// Clases reutilizables (así no dependes de otros archivos)
const CAMPO = "campo";
const ETIQUETA = "block text-sm font-semibold text-slate-700";

const ESTADO_INICIAL = {
  primerNombre: "",
  segundoNombre: "",
  primerApellido: "",
  segundoApellido: "",
  tipoDocumentoId: "1",
  numeroDocumento: "",
  telefono: "",
  direccion: "",
  ciudadId: "",
  barrioId: "",
  tipAcu: "1",
  correo: "",
  password: "",
  confirmarPassword: "",
};

function Seccion({ titulo, children }: { titulo: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
      <legend className="px-2 text-sm font-bold text-slate-800">
        {titulo}
      </legend>
      <div className="grid gap-4 pt-2 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function RegistroUser() {
  const navigate = useNavigate();
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [ciudades, setCiudades] = useState<any[]>([]);
  const [barrios, setBarrios] = useState<any[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  useEffect(() => {
    getCiudades()
      .then((data: any) => setCiudades(Array.isArray(data) ? data : []))
      .catch(() => setCiudades([]));

    // La tabla barrio no está ligada a ciudad: se cargan todos una sola vez
    getBarrios()
      .then((data: any) => setBarrios(Array.isArray(data) ? data : []))
      .catch(() => setBarrios([]));
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setExito("");

    if (form.password !== form.confirmarPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setCargando(true);

    try {
      const nomb = [form.primerNombre.trim(), form.segundoNombre.trim()].filter(Boolean).join(" ");
      const apell = [form.primerApellido.trim(), form.segundoApellido.trim()].filter(Boolean).join(" ");

      // Nombres EXACTOS que espera el backend (UsuarioDto + AcudienteDto).
      // ciudad y barrio van como TEXTO: "05001" no debe volverse 5001.
      const payload = {
        nomb,
        apell,
        direc: form.direccion.trim() || null,
        tele: form.telefono.trim(),
        tipoDoc: Number(form.tipoDocumentoId),
        numDoc: form.numeroDocumento.trim(),
        barrio: form.barrioId,
        ciudad: form.ciudadId,
        user: form.correo.trim().toLowerCase(),
        password: form.password,
        tipAcu: Number(form.tipAcu),
      };

      const response = await fetch(`${API_BASE}/acudientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const detalle = Array.isArray(data?.errors)
          ? data.errors.map((err: any) => err.defaultMessage).join(" · ")
          : "";
        throw new Error(detalle || data?.message || `Error al registrar (${response.status})`);
      }

      setExito("Registro exitoso. Redirigiendo al inicio de sesión...");
      setTimeout(() => navigate("/login"), 1500);
    } catch (err: any) {
      setError(err?.message || "No se pudo completar el registro.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-slate-950 px-4 py-8 sm:py-12">
      <div aria-hidden="true" className="absolute -left-40 -top-40 -z-10 size-[34rem] rounded-full bg-emerald-500/15 blur-3xl" />
      <div aria-hidden="true" className="absolute -bottom-48 right-0 -z-10 size-[36rem] rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="mx-auto w-full max-w-4xl overflow-hidden rounded-[28px] border border-white/70 bg-white shadow-[0_35px_100px_-35px_rgba(0,0,0,0.65)]">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 px-5 py-5 sm:px-8">
          <Link to="/" className="inline-flex items-center gap-3" aria-label="Volver al inicio">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <BookOpen size={20} />
            </span>
            <span>
              <span className="block text-base font-extrabold tracking-tight text-slate-900">TinyLog</span>
              <span className="block text-xs text-slate-500">Liceo Infantil Nany</span>
            </span>
          </Link>
          <Link to="/login" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-emerald-800">
            <ArrowLeft size={15} /> Ya tengo cuenta
          </Link>
        </div>

        <div className="px-5 py-7 sm:px-8 sm:py-9">
          <div className="mb-7 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-700">Únete a la comunidad</p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">Crear cuenta de acudiente</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Completa tus datos para mantenerte al tanto de la vida escolar.
            </p>
          </div>

          {error && (
            <p role="alert" className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm text-red-800">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </p>
          )}
          {exito && (
            <p role="status" className="mb-5 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm text-emerald-800">
              <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              <span>{exito}</span>
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Seccion titulo="Datos personales">
            <label className={ETIQUETA}>
              Primer nombre *
              <input className={CAMPO} name="primerNombre" value={form.primerNombre} onChange={handleChange} required minLength={2} placeholder="Juan" />
            </label>
            <label className={ETIQUETA}>
              Segundo nombre
              <input className={CAMPO} name="segundoNombre" value={form.segundoNombre} onChange={handleChange} placeholder="Carlos" />
            </label>
            <label className={ETIQUETA}>
              Primer apellido *
              <input className={CAMPO} name="primerApellido" value={form.primerApellido} onChange={handleChange} required minLength={2} placeholder="Riaño" />
            </label>
            <label className={ETIQUETA}>
              Segundo apellido
              <input className={CAMPO} name="segundoApellido" value={form.segundoApellido} onChange={handleChange} placeholder="Morales" />
            </label>
            <label className={ETIQUETA}>
              Tipo de documento
              <select className={CAMPO} name="tipoDocumentoId" value={form.tipoDocumentoId} onChange={handleChange}>
                <option value="1">Cédula de Ciudadanía</option>
                <option value="2">Cédula de Extranjería</option>
                <option value="3">Pasaporte</option>
              </select>
            </label>
            <label className={ETIQUETA}>
              Número de documento *
              <input className={CAMPO} name="numeroDocumento" value={form.numeroDocumento} onChange={handleChange} required placeholder="1012345678" />
            </label>
            <label className={`${ETIQUETA} sm:col-span-2`}>
              Parentesco con el niño(a) *
              <select className={CAMPO} name="tipAcu" value={form.tipAcu} onChange={handleChange}>
                <option value="1">Madre</option>
                <option value="2">Padre</option>
                <option value="3">Otro</option>
              </select>
            </label>
            </Seccion>

            <Seccion titulo="Contacto y ubicación">
            <label className={ETIQUETA}>
              Teléfono *
              <input className={CAMPO} type="tel" name="telefono" value={form.telefono} onChange={handleChange} required pattern="[0-9+\-]+" title="Solo números, + y -" placeholder="3001234567" />
            </label>
            <label className={ETIQUETA}>
              Dirección
              <input className={CAMPO} name="direccion" value={form.direccion} onChange={handleChange} maxLength={120} placeholder="Cra 90 # 130 - 20" />
            </label>
            <label className={ETIQUETA}>
              Ciudad *
              <select className={CAMPO} name="ciudadId" value={form.ciudadId} onChange={handleChange} required>
                <option value="">Selecciona ciudad</option>
                {ciudades.map((c: any) => (
                  <option key={c.codigo ?? c.id} value={String(c.codigo ?? c.id)}>{c.nombre}</option>
                ))}
              </select>
            </label>
            <label className={ETIQUETA}>
              Barrio *
              <select className={CAMPO} name="barrioId" value={form.barrioId} onChange={handleChange} required>
                <option value="">Selecciona barrio</option>
                {barrios.map((b: any) => (
                  <option key={b.codigo ?? b.id} value={String(b.codigo ?? b.id)}>{b.nombre}</option>
                ))}
              </select>
            </label>
            </Seccion>

            <Seccion titulo="Acceso a TinyLog">
            <label className={`${ETIQUETA} sm:col-span-2`}>
              Correo electrónico (será tu usuario) *
              <input className={CAMPO} type="email" name="correo" value={form.correo} onChange={handleChange} required maxLength={80} placeholder="usuario@correo.com" />
            </label>
            <label className={ETIQUETA}>
              Contraseña (8 a 20 caracteres) *
              <input className={CAMPO} type="password" name="password" value={form.password} onChange={handleChange} required minLength={8} maxLength={20} />
            </label>
            <label className={ETIQUETA}>
              Confirmar contraseña *
              <input className={CAMPO} type="password" name="confirmarPassword" value={form.confirmarPassword} onChange={handleChange} required minLength={8} maxLength={20} />
            </label>
            </Seccion>

            <button
              type="submit"
              disabled={cargando}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {cargando ? "Registrando..." : "Crear cuenta"}
              {!cargando && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500">
            Tus datos se utilizarán para gestionar tu acceso a TinyLog.
          </p>
        </div>
      </div>
    </main>
  );
}