
export interface SimulationRequest {
  name: string;
  width: number;
  height: number;
  frequency: number;
  tx_power: number;
  ap_x: number;
  ap_y: number;
  path_loss_exponent: number;
  resolution: number;
}

export interface SimulationResult {
  x: number[];
  y: number[];
  rssi: number[][];
  coverage_percentage: number;
  minimum_rssi: number;
  maximum_rssi: number;
  coverage_threshold: number;
  grid_width: number;
  grid_height: number;
}

export interface SimulationResponse {
  message: string;
  simulation: {
    id: number;
    name: string;
    coverage_percentage: number;
    results: SimulationResult;
  };
}
