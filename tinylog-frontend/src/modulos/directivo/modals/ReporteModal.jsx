import { useState } from "react";
import { Area, Aviso, Botones, Campo, Lista, Ventana } from "./Formulario";

export default function ReporteModal({ estudiantes, onSave, onClose }) {
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.target));

    if (d.fechaFin < d.fechaInicio) {
      setError("La fecha de fin no puede ser anterior al inicio.");
      return;
    }

    setError("");
    setEnviando(true);
    const datos = {
      titulo: d.titulo.trim(),
      tipoReporte: d.tipoReporte.trim(),
      fechaInicio: d.fechaInicio,
      fechaFin: d.fechaFin,
      estudianteId: d.estudianteId ? Number(d.estudianteId) : null,
      observaciones: d.observaciones.trim() || null,
    };

    try {
      await onSave(datos);
      onClose();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <Ventana titulo="Generar reporte" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Aviso>{error}</Aviso>}
        <Campo label="Título" name="titulo" required maxLength={120} />
        <Campo label="Tipo" name="tipoReporte" required maxLength={40} list="tipos-reporte" placeholder="Ej: Mensual" />
        <datalist id="tipos-reporte">
          <option value="Diario" />
          <option value="Semanal" />
          <option value="Mensual" />
          <option value="Por estudiante" />
        </datalist>
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Desde" name="fechaInicio" type="date" required />
          <Campo label="Hasta" name="fechaFin" type="date" required />
        </div>
        <Lista
          label="Estudiante (vacío = todos)"
          name="estudianteId"
          opciones={estudiantes.map((s) => ({ value: s.id, label: `${s.nombre} ${s.apellido}` }))}
        />
        <Area label="Observaciones (opcional)" name="observaciones" maxLength={500} />
        <Botones enviando={enviando} onClose={onClose} textoGuardar="Generar" />
      </form>
    </Ventana>
  );
}