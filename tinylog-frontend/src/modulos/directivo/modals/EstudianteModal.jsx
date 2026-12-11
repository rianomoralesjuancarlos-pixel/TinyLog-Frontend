import { useState } from "react";
import { Area, Aviso, Botones, Campo, Lista, Ventana } from "./Formulario";

export default function EstudianteModal({ estudianteEditar, acudientes, docentes, onSave, onClose }) {
  const est = estudianteEditar ?? {};
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);

    const d = Object.fromEntries(new FormData(e.target));
    const datos = {
      nombre: d.nombre.trim(),
      apellido: d.apellido.trim(),
      fechaNacimiento: d.fechaNacimiento || null,
      nivel: d.nivel.trim(),
      salon: d.salon.trim(),
      acudienteId: Number(d.acudienteId),
      docenteId: d.docenteId ? Number(d.docenteId) : null,
      observaciones: d.observaciones.trim() || null,
    };

    try {
      await onSave(datos, est.id);
      onClose();
    } catch (err) {
      setError(err.message);
      setEnviando(false);
    }
  };

  return (
    <Ventana titulo={est.id ? "Editar estudiante" : "Matricular estudiante"} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {error && <Aviso>{error}</Aviso>}
        <div className="grid gap-4 sm:grid-cols-2">
          <Campo label="Nombre" name="nombre" required maxLength={80} defaultValue={est.nombre} />
          <Campo label="Apellido" name="apellido" required maxLength={80} defaultValue={est.apellido} />
          <Campo label="Fecha de nacimiento" name="fechaNacimiento" type="date" defaultValue={est.fechaNacimiento ?? ""} />
          <Campo label="Nivel" name="nivel" required maxLength={30} list="niveles" placeholder="Ej: Jardín" defaultValue={est.nivel} />
          <datalist id="niveles">
            <option value="Párvulos" />
            <option value="Prejardín" />
            <option value="Jardín" />
          </datalist>
          <Campo label="Salón" name="salon" required maxLength={30} defaultValue={est.salon} />
          <Lista
            label="Acudiente"
            name="acudienteId"
            required
            defaultValue={est.acudienteId ?? ""}
            opciones={acudientes.map((a) => ({ value: a.id, label: `${a.nomb} ${a.apell}` }))}
          />
          <Lista
            label="Docente responsable"
            name="docenteId"
            required
            defaultValue={est.docenteId ?? ""}
            opciones={docentes.map((docente) => ({
              value: docente.id,
              label: `${docente.nomb} ${docente.apell}`,
            }))}
          />
        </div>
        <Area label="Observaciones (opcional)" name="observaciones" maxLength={255} defaultValue={est.observaciones ?? ""} />
        <Botones enviando={enviando} onClose={onClose} />
      </form>
    </Ventana>
  );
}