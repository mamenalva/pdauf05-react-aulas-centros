import { useState, useEffect } from "react";
import ListadoAulas from "./components/ListadoAulas";
import FormularioAula from "./components/FormularioAula";
import {
  getAulas,
  deleteAula,
  incrementarContador,
  createAula,
} from "./services/aulaService";
import { getCentros } from "./services/centroService";

function App() {
  const [aulas, setAulas] = useState([]);
  const [soloOrdenadores, setSoloOrdenadores] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [estadoServidor, setEstadoServidor] = useState("");

  // Estados del formulario
  const [numeroAula, setNumeroAula] = useState("");
  const [comentarios, setComentarios] = useState("");
  const [esAulaOrdenadores, setEsAulaOrdenadores] = useState(false);
  const [centros, setCentros] = useState([]);
  const [centroId, setCentroId] = useState("");

  function iniciarGuardado() {
    setEstadoServidor("guardando");
  }

  function finalizarGuardado() {
    setEstadoServidor("guardado");
    setTimeout(() => setEstadoServidor(""), 1000);
  }

  useEffect(() => {
    Promise.all([getAulas(), getCentros()])
      .then(([dataAulas, dataCentros]) => {
        console.log("Centros:", dataCentros);
        setAulas(dataAulas);
        setCentros(dataCentros);
        if (dataCentros.length > 0) setCentroId(dataCentros[0].id);
      })
      .catch(() => setError("No se pudo conectar con el servidor"))
      .finally(() => setLoading(false));
  }, []);

  async function agregarAula(e) {
    e.preventDefault();
    iniciarGuardado();
    const nuevaAula = {
      numeroAula: parseInt(numeroAula),
      comentarios: comentarios,
      esAulaOrdenadores: esAulaOrdenadores,
      centro: { id: centroId },
    };
    const aulaCreada = await createAula(nuevaAula);
    const centroCompleto = centros.find((c) => c.id === parseInt(centroId));
    aulaCreada.centro = centroCompleto;
    setAulas([...aulas, aulaCreada]);
    setNumeroAula("");
    setComentarios("");
    setEsAulaOrdenadores(false);
    if (centros.length > 0) setCentroId(centros[0].id);
    finalizarGuardado();
  }

  async function borrarAula(id) {
    iniciarGuardado();
    await deleteAula(id);
    setAulas(aulas.filter((a) => a.id !== id));
    finalizarGuardado();
  }

  async function sumarContador(id) {
    iniciarGuardado();
    const aulaActualizada = await incrementarContador(id);
    setAulas(aulas.map((a) => (a.id === id ? aulaActualizada : a)));
    finalizarGuardado();
  }

  function ordenarAscendente() {
    setAulas([...aulas].sort((a, b) => a.numeroAula - b.numeroAula));
  }

  function ordenarDescendente() {
    setAulas([...aulas].sort((a, b) => b.numeroAula - a.numeroAula));
  }

  const aulasMostradas = soloOrdenadores
    ? aulas.filter((a) => a.esAulaOrdenadores)
    : aulas;

  return (
    <>
      <h1>Gestión de Aulas</h1>

      {loading && <p>Cargando aulas...</p>}
      {error && <p>{error}</p>}
      {estadoServidor === "guardando" && <p>Guardando cambios...</p>}
      {estadoServidor === "guardado" && <p>✓ Cambios guardados</p>}

      <button onClick={ordenarAscendente}>Ordenar ↑</button>
      <button onClick={ordenarDescendente}>Ordenar ↓</button>
      <button onClick={() => setSoloOrdenadores(!soloOrdenadores)}>
        {soloOrdenadores ? "Mostrar todas" : "Solo ordenadores"}
      </button>

      <ListadoAulas
        aulas={aulasMostradas}
        borrarAula={borrarAula}
        sumarContador={sumarContador}
      />
      <FormularioAula
        agregarAula={agregarAula}
        numeroAula={numeroAula}
        setNumeroAula={setNumeroAula}
        comentarios={comentarios}
        setComentarios={setComentarios}
        esAulaOrdenadores={esAulaOrdenadores}
        setEsAulaOrdenadores={setEsAulaOrdenadores}
        centros={centros}
        centroId={centroId}
        setCentroId={setCentroId}
      />
    </>
  );
}

export default App;
