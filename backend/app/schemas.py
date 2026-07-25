from typing import Optional, List
from pydantic import BaseModel


class UserCreate(BaseModel):
    email: str
    password: str


class Token(BaseModel):
    access_token: str
    token_type: str


class UserOut(BaseModel):
    id: int
    email: str


class FarmOut(BaseModel):
    id: int
    name: str
    location: str
    acreage: float


class ZoneOut(BaseModel):
    id: int
    name: str
    crop_type: str
    soil_type: str
    moisture: float
    temperature: float
    humidity: float
    npk: str
    last_irrigation: Optional[str]
    status: str
    zone_index: int


class CropOut(BaseModel):
    id: int
    name: str
    crop_type: str
    planting_date: str
    farm_zone_id: int
    soil_type: str
    growth_stage: str
    health_status: str
    irrigation_requirement: str
    watering_frequency: str


class CropCreate(BaseModel):
    name: str
    crop_type: str
    planting_date: str
    farm_zone_id: int
    soil_type: str
    growth_stage: str
    health_status: str
    irrigation_requirement: str
    watering_frequency: str


class SensorOut(BaseModel):
    id: int
    name: str
    sensor_type: str
    location: str
    status: str
    battery: float
    value: float
    unit: str
    last_updated: Optional[str]


class AlertOut(BaseModel):
    id: int
    title: str
    message: str
    severity: str
    is_read: bool
    zone_id: Optional[int]


class RecommendationOut(BaseModel):
    recommendation_type: str
    status: str
    reason: str
    recommendation: str
    expected_result: str
    confidence_score: float
    risk_level: str
    water_saving_estimate: str


class SimulationOut(BaseModel):
    enabled: bool
    last_updated: str
    message: str
