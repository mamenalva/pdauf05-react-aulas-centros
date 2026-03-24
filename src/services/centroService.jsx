const BASE_URL = "http://localhost:8080/api/centros";

export async function getCentros() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Error al obtener centros");
  return res.json();
}
