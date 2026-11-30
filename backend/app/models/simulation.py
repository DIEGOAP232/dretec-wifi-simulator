from datetime import datetime

from sqlalchemy import DateTime, Float, Integer, JSON, String, func
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import Base


class Simulation(Base):
    __tablename__ = "simulations"

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String(150),
        nullable=False,
    )

    width: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    height: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    frequency: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    tx_power: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    ap_x: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    ap_y: Mapped[float] = mapped_column(
        Float,
        nullable=False,
    )

    path_loss_exponent: Mapped[float] = mapped_column(
        Float,
        default=3.0,
        nullable=False,
    )

    coverage_percentage: Mapped[float | None] = mapped_column(
        Float,
        nullable=True,
    )

    results: Mapped[dict | None] = mapped_column(
        JSON,
        nullable=True,
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
