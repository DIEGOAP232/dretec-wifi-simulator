
import { useEffect, useRef } from "react";
import type { SimulationResult } from "../../types/simulation";

interface HeatmapProps {
  results: SimulationResult;
  apX: number;
  apY: number;
  width: number;
  height: number;
}

function getSignalColor(value: number): string {
  if (value >= -50) return "#16a34a";
  if (value >= -60) return "#84cc16";
  if (value >= -67) return "#eab308";
  if (value >= -75) return "#f97316";
  return "#dc2626";
}

export default function Heatmap({
  results,
  apX,
  apY,
  width,
  height,
}: HeatmapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context || results.rssi.length === 0) {
      return;
    }

    const rows = results.rssi.length;
    const columns = results.rssi[0]?.length ?? 0;

    if (columns === 0 || results.x.length !== columns ||
        results.y.length !== rows) {
      return;
    }

    const cellSize = 18;
    const marginLeft = 48;
    const marginTop = 20;
    const marginBottom = 42;
    const marginRight = 15;

    const plotWidth = columns * cellSize;
    const plotHeight = rows * cellSize;

    canvas.width = marginLeft + plotWidth + marginRight;
    canvas.height = marginTop + plotHeight + marginBottom;

    context.fillStyle = "#0b1120";
    context.fillRect(0, 0, canvas.width, canvas.height);

    // Dibujar el mapa RSSI
    results.rssi.forEach((row, y) => {
      row.forEach((value, x) => {
        context.fillStyle = getSignalColor(value);

        context.fillRect(
          marginLeft + x * cellSize,
          marginTop + (rows - 1 - y) * cellSize,
          cellSize,
          cellSize
        );
      });
    });

    // Cuadrícula de referencia cada 5 metros
    context.strokeStyle = "rgba(255,255,255,0.22)";
    context.lineWidth = 1;
    context.font = "11px Arial";
    context.fillStyle = "#cbd5e1";

    const xStep = results.x.length > 1
      ? results.x[1] - results.x[0]
      : 1;

    const yStep = results.y.length > 1
      ? results.y[1] - results.y[0]
      : 1;

    const xInterval = Math.max(1, Math.round(5 / xStep));
    const yInterval = Math.max(1, Math.round(5 / yStep));

    results.x.forEach((value, index) => {
      if (index % xInterval !== 0 && index !== columns - 1) return;

      const x = marginLeft + index * cellSize + cellSize / 2;

      context.beginPath();
      context.moveTo(x, marginTop);
      context.lineTo(x, marginTop + plotHeight);
      context.stroke();

      context.textAlign = "center";
      context.fillText(
        `${value.toFixed(1)}`,
        x,
        marginTop + plotHeight + 17
      );
    });

    results.y.forEach((value, index) => {
      if (index % yInterval !== 0 && index !== rows - 1) return;

      const y = marginTop + (rows - 1 - index) * cellSize + cellSize / 2;

      context.beginPath();
      context.moveTo(marginLeft, y);
      context.lineTo(marginLeft + plotWidth, y);
      context.stroke();

      context.textAlign = "right";
      context.fillText(`${value.toFixed(1)}`, marginLeft - 9, y + 4);
    });

    // Etiquetas de los ejes
    context.fillStyle = "#f8fafc";
    context.font = "bold 12px Arial";
    context.textAlign = "center";
    context.fillText(
      "Ancho (metros)",
      marginLeft + plotWidth / 2,
      canvas.height - 5
    );

    context.save();
    context.translate(13, marginTop + plotHeight / 2);
    context.rotate(-Math.PI / 2);
    context.fillText("Largo (metros)", 0, 0);
    context.restore();

    // Posición del punto de acceso
    const apColumn = (apX - results.x[0]) / xStep;
    const apRow = (apY - results.y[0]) / yStep;

    const apCanvasX =
      marginLeft + apColumn * cellSize + cellSize / 2;

    const apCanvasY =
      marginTop + (rows - 1 - apRow) * cellSize + cellSize / 2;

    // Área de referencia del AP
    context.beginPath();
    context.arc(apCanvasX, apCanvasY, 13, 0, Math.PI * 2);
    context.strokeStyle = "rgba(255,255,255,0.8)";
    context.lineWidth = 1.5;
    context.stroke();

    // Marcador del AP
    context.beginPath();
    context.arc(apCanvasX, apCanvasY, 6, 0, Math.PI * 2);
    context.fillStyle = "#ffffff";
    context.fill();
    context.lineWidth = 2;
    context.strokeStyle = "#111827";
    context.stroke();

  }, [results, apX, apY, width, height]);

  return (
    <div className="heatmap-container">
      <div className="heatmap-header">
        <h3>Mapa de calor de cobertura Wi-Fi</h3>
        <span>{width} m × {height} m</span>
      </div>

      <div className="heatmap-canvas-wrapper">
        <canvas
          ref={canvasRef}
          className="heatmap-canvas"
        />
      </div>

      <div className="heatmap-legend">
        <span><i style={{ background: "#16a34a" }} /> Excelente (≥ -50)</span>
        <span><i style={{ background: "#84cc16" }} /> Buena (≥ -60)</span>
        <span><i style={{ background: "#eab308" }} /> Aceptable (≥ -67)</span>
        <span><i style={{ background: "#f97316" }} /> Débil (≥ -75)</span>
        <span><i style={{ background: "#dc2626" }} /> Muy débil</span>
      </div>

      <p className="heatmap-note">
        El punto blanco representa el punto de acceso.
        La cuadrícula indica coordenadas en metros.
        Los valores RSSI son estimaciones matemáticas.
      </p>
    </div>
  );
}
