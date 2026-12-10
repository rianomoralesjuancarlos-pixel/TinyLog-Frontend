export async function getBarrios() {
  const r = await fetch("http://localhost:8080/api/barrio");
  if (!r.ok) throw new Error("No se pudieron cargar los barrios");
  return r.json();
}