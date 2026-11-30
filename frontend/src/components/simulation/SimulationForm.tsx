
import { useState } from "react";
import type { FormEvent } from "react";
import type { SimulationRequest } from "../../types/simulation";

interface SimulationFormProps {
  onSubmit: (data: SimulationRequest) => Promise<void>;
  loading: boolean;
}

export default function SimulationForm({
  onSubmit,
  loading,
}: SimulationFormProps) {
  const [form, setForm] = useState<SimulationRequest>({
    name: "Nueva simulación",
    width: 20,
    height: 15,
    frequency: 2.4,
    tx_power: 20,
    ap_x: 10,
    ap_y: 7.5,
    path_loss_exponent: 3,
    resolution: 0.5,
  });

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "name" ? value : Number(value),
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="simulation-form">
      <div className="form-group">
        <label htmlFor="name">Nombre de simulación</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          required
          minLength={3}
          maxLength={150}
        />
      </div>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="width">Ancho (m)</label>
          <input
            id="width"
            name="width"
            type="number"
            min="0.1"
            max="200"
            step="0.5"
            value={form.width}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="height">Largo (m)</label>
          <input
            id="height"
            name="height"
            type="number"
            min="0.1"
            max="200"
            step="0.5"
            value={form.height}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="frequency">Frecuencia (GHz)</label>
          <select
            id="frequency"
            name="frequency"
            value={form.frequency}
            onChange={(event) =>
              setForm((previous) => ({
                ...previous,
                frequency: Number(event.target.value),
              }))
            }
          >
            <option value={2.4}>2.4 GHz</option>
            <option value={5}>5 GHz</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="tx_power">Potencia (dBm)</label>
          <input
            id="tx_power"
            name="tx_power"
            type="number"
            min="0.1"
            max="40"
            step="0.5"
            value={form.tx_power}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ap_x">Posición AP X (m)</label>
          <input
            id="ap_x"
            name="ap_x"
            type="number"
            min="0"
            value={form.ap_x}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="ap_y">Posición AP Y (m)</label>
          <input
            id="ap_y"
            name="ap_y"
            type="number"
            min="0"
            value={form.ap_y}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="path_loss_exponent">
            Exponente de pérdida
          </label>
          <input
            id="path_loss_exponent"
            name="path_loss_exponent"
            type="number"
            min="0.1"
            max="10"
            step="0.1"
            value={form.path_loss_exponent}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="resolution">Resolución (m)</label>
          <input
            id="resolution"
            name="resolution"
            type="number"
            min="0.25"
            max="5"
            step="0.25"
            value={form.resolution}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Calculando..." : "Ejecutar simulación"}
      </button>
    </form>
  );
}
