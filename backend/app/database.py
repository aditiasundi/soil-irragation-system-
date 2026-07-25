from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from sqlalchemy import inspect

DB_PATH = Path(__file__).resolve().parent / "smartsoil.db"
SQLALCHEMY_DATABASE_URL = f"sqlite:///{DB_PATH}"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL,
    connect_args={"check_same_thread": False},
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


def create_db_and_tables() -> None:
    from app.models.models import User, Farm, FarmZone, Crop, Sensor, SensorReading, IrrigationEvent, Alert
    Base.metadata.create_all(bind=engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def seed_demo_data() -> None:
    from app.models.models import User, Farm, FarmZone, Crop, Sensor, Alert
    from sqlalchemy.orm import Session

    db: Session = SessionLocal()
    try:
        if db.query(User).first():
            return
        demo_user = User(email="demo@smartsoil.ai", password_hash="$2b$12$6WmY4Z7zQmV8wS0h0Qj4VORHWuXXNo8O1dTxM4dV3u2x8hU5S2rS")
        db.add(demo_user)
        db.flush()

        farm = Farm(name="Green Valley Farm", location="Nashik, India", acreage=48.5, owner_id=demo_user.id)
        db.add(farm)
        db.flush()

        zones = [
            FarmZone(name="Zone A", farm_id=farm.id, crop_type="Tomato", soil_type="Loamy", moisture=72, temperature=27, humidity=58, npk="12-8-14", last_irrigation="2h ago", status="Healthy", zone_index=1),
            FarmZone(name="Zone B", farm_id=farm.id, crop_type="Maize", soil_type="Clay", moisture=38, temperature=32, humidity=42, npk="10-7-10", last_irrigation="5h ago", status="Needs Attention", zone_index=2),
            FarmZone(name="Zone C", farm_id=farm.id, crop_type="Wheat", soil_type="Sandy", moisture=18, temperature=35, humidity=30, npk="8-5-9", last_irrigation="8h ago", status="Critical", zone_index=3),
            FarmZone(name="Zone D", farm_id=farm.id, crop_type="Rice", soil_type="Clay Loam", moisture=65, temperature=29, humidity=54, npk="11-6-12", last_irrigation="3h ago", status="Healthy", zone_index=4),
        ]
        db.add_all(zones)
        db.flush()

        crops = [
            Crop(name="Tomato Plot", crop_type="Tomato", planting_date="2026-05-14", farm_zone_id=zones[0].id, soil_type="Loamy", growth_stage="Flowering", health_status="Healthy", irrigation_requirement="Moderate", watering_frequency="Every 2 days"),
            Crop(name="Maize Bed", crop_type="Maize", planting_date="2026-05-03", farm_zone_id=zones[1].id, soil_type="Clay", growth_stage="Vegetative", health_status="Needs Attention", irrigation_requirement="High", watering_frequency="Daily"),
            Crop(name="Wheat Field", crop_type="Wheat", planting_date="2026-04-22", farm_zone_id=zones[2].id, soil_type="Sandy", growth_stage="Early Growth", health_status="Critical", irrigation_requirement="Very High", watering_frequency="Twice daily"),
            Crop(name="Rice Basin", crop_type="Rice", planting_date="2026-05-20", farm_zone_id=zones[3].id, soil_type="Clay Loam", growth_stage="Tillering", health_status="Healthy", irrigation_requirement="Moderate", watering_frequency="Every 1 day"),
        ]
        db.add_all(crops)

        sensors = [
            Sensor(name="Soil Moisture Sensor", sensor_type="soil_moisture", location="Zone A", status="online", battery=87, value=72, unit="%", last_updated="2026-07-25T08:30:00"),
            Sensor(name="Temperature Sensor", sensor_type="temperature", location="Zone B", status="online", battery=74, value=32, unit="°C", last_updated="2026-07-25T08:30:00"),
            Sensor(name="Humidity Sensor", sensor_type="humidity", location="Zone C", status="online", battery=69, value=30, unit="%", last_updated="2026-07-25T08:30:00"),
            Sensor(name="NPK Sensor", sensor_type="npk", location="Zone D", status="online", battery=92, value=12, unit="NPK", last_updated="2026-07-25T08:30:00"),
            Sensor(name="Rain Sensor", sensor_type="rain", location="Farm Center", status="online", battery=81, value=18, unit="%", last_updated="2026-07-25T08:30:00"),
        ]
        db.add_all(sensors)
        db.flush()

        alerts = [
            Alert(title="Zone B moisture low", message="Soil moisture in Zone B is below the optimal range.", severity="warning", is_read=False, zone_id=zones[1].id),
            Alert(title="Zone C critically dry", message="Zone C requires immediate irrigation support.", severity="critical", is_read=False, zone_id=zones[2].id),
            Alert(title="Rain expected soon", message="Rain probability is expected to increase in the next 2 hours.", severity="info", is_read=True, zone_id=None),
        ]
        db.add_all(alerts)

        db.commit()
    finally:
        db.close()
