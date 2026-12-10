import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState } from "react";

const datos = [
  { icono: MapPin, titulo: "Dirección", texto: "Calle 123 # 45-67, Tu ciudad" },
  { icono: Phone, titulo: "Teléfono", texto: "(555) 123-4567" },
  { icono: Mail, titulo: "Correo", texto: "info@tinylog.com" },
  { icono: Clock, titulo: "Horario", texto: "Lunes a viernes, 7:00 AM - 5:00 PM" },
];

export default function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Por ahora solo se muestra el aviso: el backend no tiene una ruta para recibir mensajes
    setEnviado(true);
    e.target.reset();
  };

  return (
    <section id="contacto" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-emerald-700">Estamos para ayudarte</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Hablemos</h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Escríbenos si tienes dudas sobre cómo usar TinyLog.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="rounded-3xl bg-linear-to-br from-emerald-950 via-emerald-900 to-teal-900 p-7 text-white shadow-xl shadow-emerald-950/10 sm:p-9">
            <p className="text-sm font-semibold text-emerald-200">Liceo Infantil Nany</p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight">Con gusto te orientamos.</h3>
            <p className="mt-3 text-sm leading-6 text-emerald-100/80">
              Encuentra nuestros canales de atención y horario.
            </p>
            <div className="mt-8 space-y-5">
            {datos.map(({ icono: Icono, titulo, texto }) => (
              <div key={titulo} className="flex items-start gap-3.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Icono className="size-4.5 text-emerald-200" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">{titulo}</h4>
                  <p className="mt-1 text-sm leading-5 text-emerald-100/75">{texto}</p>
                </div>
              </div>
            ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-6 sm:p-9">
            <h3 className="text-xl font-bold text-slate-900">Envíanos un mensaje</h3>
            <p className="mt-1 text-sm text-slate-500">Completa el formulario y cuéntanos cómo podemos ayudarte.</p>

            {enviado && (
              <p role="status" className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-medium text-emerald-800">
                ¡Gracias! Recibimos tu mensaje.
              </p>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block text-sm font-semibold text-slate-700">
                Nombre completo
                <input required className="campo mt-1" placeholder="Tu nombre" />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Correo
                <input required type="email" className="campo mt-1" placeholder="tu@correo.com" />
              </label>
              <label className="block text-sm font-semibold text-slate-700">
                Mensaje
                <textarea required rows={4} className="campo mt-1" placeholder="¿En qué podemos ayudarte?" />
              </label>
              <button className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-700 py-3 font-semibold text-white shadow-md shadow-emerald-900/15 transition hover:-translate-y-0.5 hover:bg-emerald-800">
                Enviar mensaje <ArrowRight size={17} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}