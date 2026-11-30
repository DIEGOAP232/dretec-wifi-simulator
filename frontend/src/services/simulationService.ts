import api from "./api";
import type {
  SimulationRequest,
  SimulationResponse,
} from "../types/simulation";

export const runSimulation = async (
  data: SimulationRequest
): Promise<SimulationResponse> => {
  const response = await api.post<SimulationResponse>(
    "/simulations/",
    data
  );

  return response.data;
};
