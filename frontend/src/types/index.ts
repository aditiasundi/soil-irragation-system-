export interface DashboardData {
  total_farms: number;
  active_irrigation_zones: number;
  current_soil_moisture: number;
  water_used_today: number;
  water_saved: number;
  current_temperature: number;
  humidity: number;
  rain_probability: number;
  history: {
    moisture: number[];
    temperature: number[];
    humidity: number[];
    water: number[];
  };
}

export interface Zone {
  id: number;
  name: string;
  crop_type: string;
  soil_type: string;
  moisture: number;
  temperature: number;
  humidity: number;
  npk: string;
  last_irrigation: string;
  status: string;
  zone_index: number;
}

export interface Crop {
  id: number;
  name: string;
  crop_type: string;
  planting_date: string;
  farm_zone_id: number;
  soil_type: string;
  growth_stage: string;
  health_status: string;
  irrigation_requirement: string;
  watering_frequency: string;
}

export interface Sensor {
  id: number;
  name: string;
  sensor_type: string;
  location: string;
  status: string;
  battery: number;
  value: number;
  unit: string;
  last_updated: string;
}

export interface AlertItem {
  id: number;
  title: string;
  message: string;
  severity: string;
  is_read: boolean;
  zone_id: number | null;
}
