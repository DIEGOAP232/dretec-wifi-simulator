from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException

from fastapi.middleware.cors import CORSMiddleware
from app.api.simulations import router as simulations_router
from app.core.config import settings
from app.database.connection import init_db, test_database_connection


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(
    title=settings.APP_NAME,
    description="Sistema inteligente de simulación y optimización de cobertura Wi-Fi",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(simulations_router)


@app.get("/")
def root():
    return {
        "message": "DRETEC WiFi Simulator API",
        "status": "online",
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "application": settings.APP_NAME,
    }


@app.get("/health/database")
def database_health():
    try:
        result = test_database_connection()

        return {
            "status": "connected",
            "database": result[0],
            "user": result[1],
            "server": result[2],
        }

    except Exception as error:
        raise HTTPException(
            status_code=503,
            detail=f"Database connection failed: {str(error)}",
        )