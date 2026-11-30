from fastapi import APIRouter, HTTPException
from sqlalchemy import select

from app.database.connection import SessionLocal
from app.models.simulation import Simulation
from app.schemas.simulation import SimulationCreate
from app.services.wifi_engine import simulate_wifi


router = APIRouter(prefix="/simulations", tags=["Simulations"])


@router.post("/")
def create_simulation(data: SimulationCreate):

    if data.ap_x > data.width or data.ap_y > data.height:
        raise HTTPException(
            status_code=422,
            detail="El punto de acceso está fuera del ambiente."
        )

    try:
        results = simulate_wifi(
            width=data.width,
            height=data.height,
            frequency=data.frequency,
            tx_power=data.tx_power,
            ap_x=data.ap_x,
            ap_y=data.ap_y,
            path_loss_exponent=data.path_loss_exponent,
            resolution=data.resolution,
        )

        with SessionLocal() as session:
            simulation = Simulation(
                name=data.name,
                width=data.width,
                height=data.height,
                frequency=data.frequency,
                tx_power=data.tx_power,
                ap_x=data.ap_x,
                ap_y=data.ap_y,
                path_loss_exponent=data.path_loss_exponent,
                coverage_percentage=results["coverage_percentage"],
                results=results,
            )

            session.add(simulation)
            session.commit()
            session.refresh(simulation)

            return {
                "message": "Simulación ejecutada y guardada correctamente.",
                "simulation": {
                    "id": simulation.id,
                    "name": simulation.name,
                    "coverage_percentage": simulation.coverage_percentage,
                    "results": simulation.results,
                },
            }

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Error al ejecutar la simulación: {str(error)}",
        )


@router.get("/")
def list_simulations():
    with SessionLocal() as session:
        simulations = session.scalars(
            select(Simulation).order_by(Simulation.id.desc())
        ).all()

        return [
            {
                "id": item.id,
                "name": item.name,
                "coverage_percentage": item.coverage_percentage,
                "created_at": item.created_at,
            }
            for item in simulations
        ]


@router.get("/{simulation_id}")
def get_simulation(simulation_id: int):
    with SessionLocal() as session:
        simulation = session.get(Simulation, simulation_id)

        if simulation is None:
            raise HTTPException(
                status_code=404,
                detail="Simulación no encontrada."
            )

        return {
            "id": simulation.id,
            "name": simulation.name,
            "width": simulation.width,
            "height": simulation.height,
            "frequency": simulation.frequency,
            "tx_power": simulation.tx_power,
            "ap_x": simulation.ap_x,
            "ap_y": simulation.ap_y,
            "path_loss_exponent": simulation.path_loss_exponent,
            "coverage_percentage": simulation.coverage_percentage,
            "results": simulation.results,
            "created_at": simulation.created_at,
        }