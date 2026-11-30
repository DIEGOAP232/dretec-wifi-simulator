from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker

from app.core.config import settings


engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,
    echo=False,
)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)


def test_database_connection():
    with engine.connect() as connection:
        result = connection.execute(
            text(
                "SELECT current_database(), current_user, version()"
            )
        )

        return result.fetchone()


def init_db():
    from app.models.base import Base
    from app.models.simulation import Simulation

    Base.metadata.create_all(bind=engine)