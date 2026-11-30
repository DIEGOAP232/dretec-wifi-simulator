
import { useState } from "react";
import SimulationForm from "./components/simulation/SimulationForm";
import Heatmap from "./components/visualization/Heatmap";
import { runSimulation } from "./services/simulationService";
import type {
  SimulationRequest,
  SimulationResponse,
} from "./types/simulation";
import "./App.css";

function App() {
  const [simulation, setSimulation] =
    useState<SimulationResponse | null>(null);

  const [lastRequest, setLastRequest] =
    useState<SimulationRequest | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Análisis automático de la matriz RSSI
  const rssiValues = simulation
    ? simulation.simulation.results.rssi.flat()
    : [];

  const totalPoints = rssiValues.length;

  const threshold =
    simulation?.simulation.results.coverage_threshold ?? -67;

  const coveredPoints = rssiValues.filter(
    (value) => value >= threshold
  ).length;

  const weakPoints = totalPoints - coveredPoints;

  const weakPercentage =
    totalPoints > 0
      ? (weakPoints / totalPoints) * 100
      : 0;

  // Ejecutar simulación
  const handleSimulation = async (data: SimulationRequest) => {
    try {
      setLoading(true);
      setError("");

      const response = await runSimulation(data);

      setSimulation(response);
      setLastRequest(data);
    } catch (err) {
      console.error("Error al ejecutar la simulación:", err);

      setError(
        "No se pudo ejecutar la simulación. Verifica que el backend esté activo."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <span className="brand-label">DRETEC TECHNOLOGY</span>
          <h1>WiFi Simulator</h1>
          <p>
            Simulación inteligente de cobertura y propagación Wi-Fi
          </p>
        </div>

        <div className="api-status">
          <span className="status-indicator" />
          API configurada
        </div>
      </header>

      <main className="dashboard">
        <aside className="sidebar">
          <SimulationForm
            onSubmit={handleSimulation}
            loading={loading}
          />
        </aside>

        <section className="results-section">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          {!simulation && (
            <div className="empty-state">
              <h2>Centro de simulación</h2>
              <p>
                Configura los parámetros de tu entorno y ejecuta
                una simulación para visualizar la cobertura Wi-Fi.
              </p>
            </div>
          )}

          {simulation && lastRequest && (
            <>
              <div className="metrics-grid">
                <article className="metric-card">
                  <span>Cobertura estimada</span>
                  <strong>
                    {simulation.simulation.coverage_percentage.toFixed(2)}%
                  </strong>
                </article>

                <article className="metric-card">
                  <span>RSSI mínimo</span>
                  <strong>
                    {simulation.simulation.results.minimum_rssi} dBm
                  </strong>
                </article>

                <article className="metric-card">
                  <span>RSSI máximo</span>
                  <strong>
                    {simulation.simulation.results.maximum_rssi} dBm
                  </strong>
                </article>

                <article className="metric-card">
                  <span>Puntos calculados</span>
                  <strong>{totalPoints}</strong>
                </article>

                <article className="metric-card">
                  <span>Puntos con cobertura aceptable</span>
                  <strong>{coveredPoints}</strong>
                </article>

                <article className="metric-card">
                  <span>Puntos con señal deficiente</span>
                  <strong>{weakPoints}</strong>
                  <small>
                    {weakPercentage.toFixed(2)}% del área analizada
                  </small>
                </article>
              </div>

              <div className="visualization-card">
                <Heatmap
                  results={simulation.simulation.results}
                  apX={lastRequest.ap_x}
                  apY={lastRequest.ap_y}
                  width={lastRequest.width}
                  height={lastRequest.height}
                />
              </div>

              <div className="simulation-info">
                <h3>Información de la simulación</h3>

                <p>
                  Nombre: {simulation.simulation.name}
                </p>

                <p>
                  Identificador: #{simulation.simulation.id}
                </p>

                <p>
                  Frecuencia: {lastRequest.frequency} GHz
                </p>

                <p>
                  Potencia de transmisión: {lastRequest.tx_power} dBm
                </p>

                <p>
                  Ubicación del AP: ({lastRequest.ap_x}, {lastRequest.ap_y}) m
                </p>

                <p>
                  Umbral de cobertura: {threshold} dBm
                </p>

                <p>
                  Resolución espacial: {lastRequest.resolution} m
                </p>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
