from sqlalchemy import Column, Integer, String, Float, DateTime, Boolean, ForeignKey, Text
from sqlalchemy.orm import relationship
from datetime import datetime
from app.database import Base


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, index=True, nullable=False)
    password_hash = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    farms = relationship("Farm", back_populates="owner")


class Farm(Base):
    __tablename__ = "farms"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    location = Column(String(255), nullable=False)
    acreage = Column(Float, nullable=False)
    owner_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    owner = relationship("User", back_populates="farms")
    zones = relationship("FarmZone", back_populates="farm")


class FarmZone(Base):
    __tablename__ = "farm_zones"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    farm_id = Column(Integer, ForeignKey("farms.id"), nullable=False)
    crop_type = Column(String(100), nullable=False)
    soil_type = Column(String(100), nullable=False)
    moisture = Column(Float, default=0.0)
    temperature = Column(Float, default=0.0)
    humidity = Column(Float, default=0.0)
    npk = Column(String(50), nullable=False)
    last_irrigation = Column(String(50), nullable=True)
    status = Column(String(50), nullable=False)
    zone_index = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    farm = relationship("Farm", back_populates="zones")
    crops = relationship("Crop", back_populates="farm_zone")
    alerts = relationship("Alert", back_populates="zone")


class Crop(Base):
    __tablename__ = "crops"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    crop_type = Column(String(100), nullable=False)
    planting_date = Column(String(50), nullable=False)
    farm_zone_id = Column(Integer, ForeignKey("farm_zones.id"), nullable=False)
    soil_type = Column(String(100), nullable=False)
    growth_stage = Column(String(100), nullable=False)
    health_status = Column(String(50), nullable=False)
    irrigation_requirement = Column(String(100), nullable=False)
    watering_frequency = Column(String(100), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    farm_zone = relationship("FarmZone", back_populates="crops")


class Sensor(Base):
    __tablename__ = "sensors"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(255), nullable=False)
    sensor_type = Column(String(100), nullable=False)
    location = Column(String(255), nullable=False)
    status = Column(String(50), nullable=False)
    battery = Column(Float, default=100.0)
    value = Column(Float, default=0.0)
    unit = Column(String(50), nullable=False)
    last_updated = Column(String(100), nullable=True)

    readings = relationship("SensorReading", back_populates="sensor")


class SensorReading(Base):
    __tablename__ = "sensor_readings"
    id = Column(Integer, primary_key=True, index=True)
    sensor_id = Column(Integer, ForeignKey("sensors.id"), nullable=False)
    value = Column(Float, nullable=False)
    timestamp = Column(DateTime, default=datetime.utcnow)

    sensor = relationship("Sensor", back_populates="readings")


class IrrigationEvent(Base):
    __tablename__ = "irrigation_events"
    id = Column(Integer, primary_key=True, index=True)
    event_type = Column(String(100), nullable=False)
    zone_id = Column(Integer, nullable=True)
    start_time = Column(DateTime, default=datetime.utcnow)
    end_time = Column(DateTime, nullable=True)
    duration_minutes = Column(Integer, default=0)
    water_liters = Column(Float, default=0.0)
    status = Column(String(50), default="active")


class Alert(Base):
    __tablename__ = "alerts"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False)
    message = Column(Text, nullable=False)
    severity = Column(String(50), nullable=False)
    is_read = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    zone_id = Column(Integer, ForeignKey("farm_zones.id"), nullable=True)

    zone = relationship("FarmZone", back_populates="alerts")
