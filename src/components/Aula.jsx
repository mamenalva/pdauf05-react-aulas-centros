function Aula({ aula, borrarAula, sumarContador }) {
  return (
    <li>
      <strong>{aula.numeroAula}</strong> — {aula.comentarios}
      {aula.centro ? ` | ${aula.centro.nombre}` : ""} | Usos:{" "}
      {aula.contador ?? 0}{" "}
      <button onClick={() => sumarContador(aula.id)}>+1 uso</button>{" "}
      <button onClick={() => borrarAula(aula.id)}>Borrar</button>
      {aula.esAulaOrdenadores ? "🖥️ " : ""}
    </li>
  );
}

export default Aula;
