import { useState } from "react";
import "./App.css";

// URL base de tu API Gateway (sin el /{id} final)
const API_BASE = "https://5p6t2xnd41.execute-api.us-west-2.amazonaws.com/prod";

// Componente reutilizable para cada servicio
function ConsultaServicio({ titulo, recurso }) {
  const [id, setId] = useState("1");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [cargando, setCargando] = useState(false);

  const buscar = async () => {
    setCargando(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`${API_BASE}/${recurso}/${id}`);
      if (!res.ok) throw new Error(`Error ${res.status}`);
      const json = await res.json();

      // Si la tabla no tiene ese id, la API responde vacío/null
      if (!json) {
        setError(`No se encontró ${recurso} con id ${id}`);
      } else {
        setData(json);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={estilos.tarjeta}>
      <h2>{titulo}</h2>

      <div style={estilos.fila}>
        <input
          style={estilos.input}
          value={id}
          onChange={(e) => setId(e.target.value)}
          placeholder="ID"
        />
        <button style={estilos.boton} onClick={buscar} disabled={cargando}>
          {cargando ? "Buscando..." : "Buscar"}
        </button>
      </div>

      {error && <p style={{ color: "salmon" }}>{error}</p>}

      {data && (
        <pre style={estilos.resultado}>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </div>
  );
}

function App() {
  return (
    <div style={estilos.contenedor}>
      <h1>Microservicios</h1>
      <div style={estilos.grid}>
        <ConsultaServicio titulo="Usuarios" recurso="usuarios" />
        <ConsultaServicio titulo="Cursos" recurso="cursos" />
        <ConsultaServicio titulo="Inscripciones" recurso="inscripciones" />
      </div>
    </div>
  );
}

// Estilos básicos en línea (para no depender del App.css)
const estilos = {
  contenedor: {
    fontFamily: "sans-serif",
    padding: 40,
    maxWidth: 1000,
    margin: "0 auto",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 20,
  },
  tarjeta: {
    border: "1px solid #ddd",
    borderRadius: 10,
    padding: 20,
    background: "#1e1e1e",
    color: "#eee",
  },
  fila: { display: "flex", gap: 8, marginBottom: 12 },
  input: {
    flex: 1,
    padding: 8,
    borderRadius: 6,
    border: "1px solid #555",
    background: "#2a2a2a",
    color: "#eee",
  },
  boton: {
    padding: "8px 16px",
    borderRadius: 6,
    border: "none",
    background: "#4f8cff",
    color: "white",
    cursor: "pointer",
  },
  resultado: {
    background: "#111",
    padding: 12,
    borderRadius: 6,
    overflowX: "auto",
    fontSize: 13,
  },
};

export default App;
