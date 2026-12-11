import { useState } from "react";
import { Area, Aviso, Botones, Campo, Lista, Ventana } from "./Formulario";

const SANGRE = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((s) => ({ value: s, label: s }));

export default function RegistroDatosModal({ registroEditar, estudiantes, onSave, onClose }) {
  const reg = registroEditar ?? {};
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);

    const d = Object.fromEntries(new FormData(e.target));
    const datos = {
      estudianteId: Number(d.estudianteId),
      tipoSangre: d.tipoSangre,
      condicionesMedicas: d.condicionesMedicas.trim() || null,
      telefonoEmergencia: d.telefonoEmergencia.trim() || null,
    };

    try {
      await onSave(datos, reg.id);
      onClose();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <Ventana titulo={reg.id ? "Editar registro de datos" : "Nuevo registro de datos"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Aviso>{error}</Aviso>}
        <Lista
          label="Estudiante"
          name="estudianteId"
          required
          defaultValue={reg.estudianteId ?? ""}
          opciones={estudiantes.map((s) => ({ value: s.id, label: `${s.nombre} ${s.apellido}` }))}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Lista label="Tipo de sangre" name="tipoSangre" required defaultValue={reg.tipoSangre ?? ""} opciones={SANGRE} />
          <Campo
            label="Teléfono de emergencia"
            name="telefonoEmergencia"
            type="tel"
            maxLength={20}
            placeholder="3001234567"
            defaultValue={reg.telefonoEmergencia ?? ""}
          />
        </div>
        <Area
          label="Condiciones médicas o alergias (opcional)"
          name="condicionesMedicas"
          maxLength={255}
          defaultValue={reg.condicionesMedicas ?? ""}
        />
        <p className="text-xs text-slate-500">
          El acudiente se toma automáticamente del estudiante seleccionado.
        </p>
        <Botones enviando={enviando} onClose={onClose} />
      </form>
    </Ventana>
  );
}