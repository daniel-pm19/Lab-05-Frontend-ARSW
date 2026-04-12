import { useEffect, useRef, useState } from "react";
import BoardCanvas from "./components/BoardCanvas";
import { clearBoard, createUser, fetchBoard, sendPoint } from "./api/boardApi";

function App() {
  const [session, setSession] = useState(null);
  const [version, setVersion] = useState(0);
  const [status, setStatus] = useState("Conectando con el tablero...");
  const [isClearing, setIsClearing] = useState(false);
  const strokesRef = useRef([]);
  const onDrawPointRef = useRef(null);

  useEffect(() => {
    let active = true;

    createUser()
      .then((user) => {
        if (!active) {
          return;
        }
        setSession(user);
        setStatus(`Sesión activa: ${user.userId}`);
      })
      .catch((error) => {
        if (active) {
          setStatus(`No fue posible crear la sesión: ${error.message}`);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!session) {
      return undefined;
    }

    let cancelled = false;

    const syncBoard = async () => {
      try {
        const state = await fetchBoard();
        if (cancelled) {
          return;
        }
        strokesRef.current = state.strokes;
        setVersion(state.version);
      } catch (error) {
        if (!cancelled) {
          setStatus(`Error sincronizando el tablero: ${error.message}`);
        }
      }
    };

    syncBoard();
    const timer = window.setInterval(syncBoard, 500);

    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, [session]);

  onDrawPointRef.current = async (point) => {
    strokesRef.current = [
      ...strokesRef.current,
      { ...point, id: `local-${Date.now()}` },
    ];

    try {
      await sendPoint(point);
    } catch (error) {
      setStatus(`Error enviando trazo: ${error.message}`);
    }
  };

  const handleClearBoard = async () => {
    if (!session) {
      return;
    }

    setIsClearing(true);

    try {
      const state = await clearBoard(session.userId);
      strokesRef.current = state.strokes;
      setVersion(state.version);
      setStatus(`Tablero limpiado por ${session.userId}`);
    } catch (error) {
      setStatus(`No fue posible limpiar el tablero: ${error.message}`);
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <main className="page">
      <section className="hero">
        <p className="eyebrow">ARSW LAB 05</p>
        <h1>Tablero colaborativo en React + Spring</h1>
        <p className="lead">
          Cada usuario recibe un color distinto, dibuja sobre un canvas compartido
          y puede limpiar el tablero para todos.
        </p>
      </section>

      <section className="panel">
        <div className="toolbar">
          <div className="badge">
            <span className="badge-dot" style={{ backgroundColor: session?.color ?? "#d9d9d9" }} />
            <span>{session ? `Color asignado ${session.color}` : "Asignando color..."}</span>
          </div>
          <div className="badge">Versión del tablero: {version}</div>
          <button type="button" onClick={handleClearBoard} disabled={!session || isClearing}>
            {isClearing ? "Limpiando..." : "Borrar tablero"}
          </button>
        </div>

        <BoardCanvas session={session} strokesRef={strokesRef} onDrawPointRef={onDrawPointRef} />

        <div className="status-row">
          <span>{status}</span>
          <span>Backend: {import.meta.env.VITE_API_URL ?? "http://localhost:8080/api"}</span>
        </div>
      </section>
    </main>
  );
}

export default App;
