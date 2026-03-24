export default function FormularioAula({
  agregarAula,
  numeroAula,
  setNumeroAula,
  comentarios,
  setComentarios,
  esAulaOrdenadores,
  setEsAulaOrdenadores,
  centros = [],
  centroId,
  setCentroId,
}) {
  return (
    <div>
      <h2>Nueva Aula</h2>
      <form onSubmit={(e) => agregarAula(e)}>
        <div>
          <label>Número de aula: </label>
          <input
            type="text"
            placeholder="Número de aula"
            value={numeroAula}
            onChange={(e) => setNumeroAula(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Comentarios: </label>
          <input
            type="text"
            placeholder="Comentarios"
            value={comentarios}
            onChange={(e) => setComentarios(e.target.value)}
          />
        </div>
        <div>
          <label>¿Este aula tiene ordenadores? </label>
          <input
            type="checkbox"
            checked={esAulaOrdenadores}
            onChange={(e) => setEsAulaOrdenadores(e.target.checked)}
          />
        </div>
        <div>
          <label>Centro: </label>
          <select
            value={centroId}
            onChange={(e) => setCentroId(e.target.value)}
          >
            {centros.map((centro) => (
              <option key={centro.id} value={centro.id}>
                {centro.nombre} — {centro.localidad}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Añadir Aula</button>
      </form>
    </div>
  );
}
