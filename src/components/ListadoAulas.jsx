import Aula from "./Aula";

function ListadoAulas({ aulas, borrarAula, sumarContador }) {
  if (aulas.length === 0) {
    return <p>No hay aulas en la base de datos.</p>;
  }

  return (
    <ul>
      {aulas.map((aula) => (
        <Aula
          key={aula.id}
          aula={aula}
          borrarAula={borrarAula}
          sumarContador={sumarContador}
        />
      ))}
    </ul>
  );
}

export default ListadoAulas;
