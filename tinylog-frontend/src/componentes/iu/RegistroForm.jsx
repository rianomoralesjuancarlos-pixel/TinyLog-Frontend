import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getBarrios } from "../../api/barrio";
import { getCiudades } from "../../api/ciudad";
import { tiposDocumento } from "../../api/tiposDocumento";
import { registrarUsuario } from "../../services/authService";

const roles = [
  { recurso: "acudientes", nombre: "Acudiente" },
  { recurso: "docentes", nombre: "Docente" },
  { recurso: "directivos", nombre: "Directivo" },
];

const parentescos = [
  { value: "1", label: "Madre" },
  { value: "2", label: "Padre" },
  { value: "3", label: "tutor legal" },
];

function extraerOpciones(respuesta, coleccion, clavesValor, clavesEtiqueta) {
  const elementos = Array.isArray(respuesta)
    ? respuesta
    : respuesta?.[coleccion] ?? respuesta?.data ?? respuesta?.content ?? [];

  if (!Array.isArray(elementos)) {
    throw new Error(`El backend no devolvió una lista de ${coleccion}.`);
  }

  return elementos.flatMap((elemento) => {
    if (typeof elemento === "string" || typeof elemento === "number") {
      return [{ value: String(elemento), label: String(elemento) }];
    }

    const valor = clavesValor
      .map((clave) => elemento?.[clave])
      .find((dato) => dato !== undefined && dato !== null);
    const etiqueta = clavesEtiqueta
      .map((clave) => elemento?.[clave])
      .find((dato) => dato !== undefined && dato !== null);

    return valor === undefined
      ? []
      : [{ value: String(valor), label: String(etiqueta ?? valor) }];
  });
}

function Campo({ label, ...props }) {
  return (
    <label className="block text-sm text-gray-700">
      {label}
      <input required className="campo mt-1" {...props} />
    </label>
  );
}

function Lista({ label, name, opciones }) {
  return (
    <label className="block text-sm text-gray-700">
      {label}
      <select name={name} required defaultValue="" className="campo mt-1">
        <option value="" disabled>Selecciona…</option>
        {opciones.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </label>
  );
}

export default function RegistroForm() {
  const navigate = useNavigate();
  const [recurso, setRecurso] = useState("acudientes");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [ciudades, setCiudades] = useState([]);
  const [barrios, setBarrios] = useState([]);
  const [ciudadSeleccionada, setCiudadSeleccionada] = useState("");
  const [cargandoCiudades, setCargandoCiudades] = useState(true);
  const [cargandoBarrios, setCargandoBarrios] = useState(false);
  const [errorUbicacion, setErrorUbicacion] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    getCiudades({ signal: controller.signal })
      .then((respuesta) =>
        setCiudades(
          extraerOpciones(
            respuesta,
            "ciudades",
            ["codigoCiudad", "codCiudad", "codigo", "idCiudad", "id"],
            ["nombreCiudad", "nombre", "descripcion", "name"]
          )
        )
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setErrorUbicacion(err.message || "No se pudieron cargar las ciudades.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargandoCiudades(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!ciudadSeleccionada) {
      return undefined;
    }

    const controller = new AbortController();

    getBarrios(ciudadSeleccionada, "", { signal: controller.signal })
      .then((respuesta) =>
        setBarrios(
          extraerOpciones(
            respuesta,
            "barrios",
            ["codigoBarrio", "codBarrio", "codigo", "idBarrio", "id"],
            ["nombreBarrio", "nombre", "descripcion", "name"]
          )
        )
      )
      .catch((err) => {
        if (err.name !== "AbortError") {
          setErrorUbicacion(err.message || "No se pudieron cargar los barrios.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setCargandoBarrios(false);
      });

    return () => controller.abort();
  }, [ciudadSeleccionada]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);
    try {
      await registrarUsuario(recurso, Object.fromEntries(new FormData(e.target)));
      navigate("/login", { state: { mensaje: "Cuenta creada. Ya puedes iniciar sesión." } });
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <fieldset className="grid grid-cols-3 gap-2">
        <legend className="mb-2 text-sm text-gray-700">Me registro como</legend>
        {roles.map((r) => (
          <button key={r.recurso} type="button" onClick={() => setRecurso(r.recurso)} aria-pressed={recurso === r.recurso}
            className="rounded-lg border border-emerald-700 py-2 text-sm font-semibold text-emerald-800 aria-pressed:bg-emerald-700 aria-pressed:text-white">
            {r.nombre}
          </button>
        ))}
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <Campo label="Nombres" name="nomb" minLength={2} maxLength={60} />
        <Campo label="Apellidos" name="apell" minLength={2} maxLength={60} />
        <Lista label="Tipo de documento" name="tipoDoc" opciones={tiposDocumento} />
        <Campo label="Número de documento" name="numDoc" maxLength={30} />
        <Campo label="Teléfono (opcional)" name="tele" required={false} pattern="[0-9+\-]+" maxLength={20} />
        <Campo label="Dirección (opcional)" name="direc" required={false} maxLength={120} />
        <label className="block text-sm text-gray-700">
          Ciudad
          <select
            name="ciudad"
            required
            value={ciudadSeleccionada}
            onChange={(e) => {
              const ciudad = e.target.value;
              setCiudadSeleccionada(ciudad);
              setBarrios([]);
              setCargandoBarrios(Boolean(ciudad));
              setErrorUbicacion("");
            }}
            disabled={cargandoCiudades || ciudades.length === 0}
            className="campo mt-1"
          >
            <option value="">
              {cargandoCiudades ? "Cargando ciudades…" : "Selecciona una ciudad"}
            </option>
            {ciudades.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>{opcion.label}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm text-gray-700">
          Barrio
          <select
            name="barrio"
            required
            defaultValue=""
            disabled={!ciudadSeleccionada || cargandoBarrios || barrios.length === 0}
            className="campo mt-1"
          >
            <option value="">
              {!ciudadSeleccionada
                ? "Selecciona primero una ciudad"
                : cargandoBarrios
                  ? "Cargando barrios…"
                  : "Selecciona un barrio"}
            </option>
            {barrios.map((opcion) => (
              <option key={opcion.value} value={opcion.value}>{opcion.label}</option>
            ))}
          </select>
        </label>
        {errorUbicacion && (
          <p role="alert" className="sm:col-span-2 rounded-lg bg-red-50 p-3 text-sm text-red-800">
            {errorUbicacion}
          </p>
        )}

        {recurso === "acudientes" ? (
          <Lista label="Parentesco" name="tipAcu" opciones={parentescos} />
        ) : (
          <Campo label="Cargo" name="cargo" maxLength={50} />
        )}
        {recurso === "directivos" && (
          <Campo label="Correo institucional" name="correoInstitucional" type="email" maxLength={120} />
        )}

        <Campo label="Correo (será tu usuario)" name="user" type="email" maxLength={80} />
        <Campo label="Contraseña (8 a 20 caracteres)" name="password" type="password" minLength={8} maxLength={20} />
      </div>

      {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">{error}</p>}

      <button disabled={enviando} className="w-full rounded-lg bg-emerald-700 py-3 font-semibold text-white hover:bg-emerald-800 disabled:opacity-50">
        {enviando ? "Registrando…" : "Registrarme"}
      </button>
    </form>
  );
}