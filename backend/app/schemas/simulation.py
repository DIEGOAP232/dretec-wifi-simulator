from pydantic import BaseModel, Field, ConfigDict


class SimulationCreate(BaseModel):
    name: str = Field(min_length=3, max_length=150)

    width: float = Field(gt=0, le=200)
    height: float = Field(gt=0, le=200)

    frequency: float = Field(gt=0, le=10)
    tx_power: float = Field(gt=0, le=40)

    ap_x: float = Field(ge=0)
    ap_y: float = Field(ge=0)

    path_loss_exponent: float = Field(default=3.0, gt=0, le=10)
    resolution: float = Field(default=0.5, ge=0.25, le=5)


class SimulationResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    width: float
    height: float
    frequency: float
    tx_power: float
    ap_x: float
    ap_y: float
    path_loss_exponent: float
    coverage_percentage: float | None
    results: dict | None