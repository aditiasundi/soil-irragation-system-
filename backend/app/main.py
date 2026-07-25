import os
from datetime import datetime
from typing import Dict, Any

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from dotenv import load_dotenv

from app.database import Base, create_db_and_tables, get_db, seed_demo_data, engine
from app.models.models import User, Farm, FarmZone, Crop, Sensor, Alert, IrrigationEvent
from app.schemas import UserCreate, Token, UserOut, FarmOut, ZoneOut, CropOut, CropCreate, SensorOut, AlertOut, RecommendationOut, SimulationOut
from app.services.ai_engine import generate_irrigation_recommendation
from passlib.context import CryptContext
from jose import jwt, JWTError

load_dotenv()

app = FastAPI(title="SmartSoil AI", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key")
ALGORITHM = "HS256"
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


@app.on_event("startup")
def startup_event() -> None:
    create_db_and_tables()
    seed_demo_data()


@app.get("/")
def health_check() -> Dict[str, str]:
    return {"message": "SmartSoil AI API is running"}


@app.post("/api/auth/login", response_model=Token)
def login(payload: UserCreate, db: Session = Depends(get_db)) -> Token:
    user = db.query(User).filter(User.email == payload.email).first()
    if not user or not pwd_context.verify(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = jwt.encode({"sub": user.email, "user_id": user.id}, SECRET_KEY, algorithm=ALGORITHM)
    return {"access_token": token, "token_type": "bearer"}


@app.post("/api/auth/register", response_model=UserOut)
def register(payload: UserCreate, db: Session = Depends(get_db)) -> UserOut:
    existing = db.query(User).filter(User.email == payload.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="User already exists")
    user = User(email=str(payload.email), password_hash=pwd_context.hash(payload.password))
    db.add(user)
    db.commit()
    db.refresh(user)
    return {"id": user.id, "email": user.email}


@app.get("/api/dashboard")
def dashboard(db: Session = Depends(get_db)) -> Dict[str, Any]:
    farms = db.query(Farm).count()
    zones = db.query(FarmZone).all()
    moisture_values = [zone.moisture for zone in zones]
    temperature_values = [zone.temperature for zone in zones]
    humidity_values = [zone.humidity for zone in zones]
    avg_moisture = sum(moisture_values) / len(moisture_values) if moisture_values else 0
    avg_temperature = sum(temperature_values) / len(temperature_values) if temperature_values else 0
    avg_humidity = sum(humidity_values) / len(humidity_values) if humidity_values else 0
    return {
        "total_farms": farms,
        "active_irrigation_zones": sum(1 for zone in zones if zone.status != "Healthy"),
        "current_soil_moisture": round(avg_moisture, 1),
        "water_used_today": 276,
        "water_saved": 342,
        "current_temperature": round(avg_temperature, 1),
        "humidity": round(avg_humidity, 1),
        "rain_probability": 24,
        "history": {
            "moisture": [70, 68, 62, 58, 55, 49, 44],
            "temperature": [28, 29, 30, 31, 32, 31, 30],
            "humidity": [58, 57, 55, 52, 48, 47, 49],
            "water": [42, 38, 40, 43, 36, 34, 31],
        },
    }


@app.get("/api/sensors")
def sensors(db: Session = Depends(get_db)):
    sensors = db.query(Sensor).all()
    return sensors


@app.get("/api/sensors/{sensor_id}", response_model=SensorOut)
def sensor_detail(sensor_id: int, db: Session = Depends(get_db)) -> SensorOut:
    sensor = db.query(Sensor).filter(Sensor.id == sensor_id).first()
    if not sensor:
        raise HTTPException(status_code=404, detail="Sensor not found")
    return sensor


@app.get("/api/farms")
def farms(db: Session = Depends(get_db)):
    return db.query(Farm).all()


@app.get("/api/zones")
def zones(db: Session = Depends(get_db)):
    return db.query(FarmZone).all()


@app.get("/api/crops")
def crops(db: Session = Depends(get_db)):
    return db.query(Crop).all()


@app.post("/api/crops", response_model=CropOut)
def create_crop(payload: CropCreate, db: Session = Depends(get_db)) -> CropOut:
    crop = Crop(**payload.dict())
    db.add(crop)
    db.commit()
    db.refresh(crop)
    return crop


@app.get("/api/irrigation/status")
def irrigation_status(db: Session = Depends(get_db)) -> Dict[str, Any]:
    return {
        "pump_status": "Running",
        "valve_status": "Open",
        "water_flow_rate": 18,
        "current_irrigation_duration": 14,
        "water_consumed": 42,
        "mode": "Automatic",
    }


@app.post("/api/irrigation/start")
def irrigation_start(db: Session = Depends(get_db)) -> Dict[str, Any]:
    event = IrrigationEvent(event_type="start", status="active", duration_minutes=15, water_liters=42)
    db.add(event)
    db.commit()
    return {"message": "Irrigation started", "water_consumed": 42}


@app.post("/api/irrigation/stop")
def irrigation_stop(db: Session = Depends(get_db)) -> Dict[str, Any]:
    event = IrrigationEvent(event_type="stop", status="stopped", duration_minutes=0, water_liters=0)
    db.add(event)
    db.commit()
    return {"message": "Irrigation stopped"}


@app.post("/api/irrigation/schedule")
def irrigation_schedule(db: Session = Depends(get_db)) -> Dict[str, Any]:
    return {"message": "Irrigation scheduled successfully"}


@app.get("/api/analytics")
def analytics(db: Session = Depends(get_db)) -> Dict[str, Any]:
    return {
        "total_water_consumed": 2840,
        "estimated_water_saved": 1450,
        "water_usage_per_crop": {"Tomato": 780, "Maize": 650, "Wheat": 600, "Rice": 810},
        "water_usage_per_zone": {"Zone A": 720, "Zone B": 680, "Zone C": 940, "Zone D": 500},
        "irrigation_efficiency": 87,
        "traditional_vs_smart": {"traditional": 1000, "smart": 650, "estimated_saving": 350},
    }


@app.get("/api/alerts")
def alerts(db: Session = Depends(get_db)):
    return db.query(Alert).all()


@app.post("/api/ai/recommendation", response_model=RecommendationOut)
def ai_recommendation(payload: Dict[str, Any], db: Session = Depends(get_db)) -> RecommendationOut:
    result = generate_irrigation_recommendation(payload)
    return result


@app.get("/api/simulation")
def simulation() -> SimulationOut:
    return {"enabled": True, "last_updated": datetime.utcnow().isoformat(), "message": "Simulation mode is active"}


@app.post("/api/simulation/toggle")
def toggle_simulation() -> SimulationOut:
    return {"enabled": True, "last_updated": datetime.utcnow().isoformat(), "message": "Simulation enabled"}
