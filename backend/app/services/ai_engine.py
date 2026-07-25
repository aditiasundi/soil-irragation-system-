from typing import Dict, Any


def generate_irrigation_recommendation(payload: Dict[str, Any]) -> Dict[str, Any]:
    moisture = float(payload.get("soil_moisture", 0))
    temperature = float(payload.get("temperature", 0))
    humidity = float(payload.get("humidity", 0))
    rain_probability = float(payload.get("rain_probability", 0))
    crop_type = payload.get("crop_type", "Tomato")
    soil_type = payload.get("soil_type", "Loamy")
    growth_stage = payload.get("growth_stage", "Flowering")

    if moisture < 35 and temperature > 28 and humidity < 45 and rain_probability < 40:
        status = "Irrigation Recommended"
        reason = f"Soil moisture has dropped below the optimal level for {crop_type} crops. Temperature is high and rainfall probability is low."
        recommendation = "Run irrigation for approximately 18 minutes."
        expected_result = "Estimated water requirement: 42 liters."
        confidence_score = 0.91
        risk_level = "Medium"
        water_saving_estimate = "35% less water than traditional flooding"
    elif moisture < 50 and temperature > 30:
        status = "Irrigation Suggested"
        reason = f"{crop_type} crops are showing mild stress in {soil_type} soil."
        recommendation = "Run irrigation for 10 minutes to stabilize root hydration."
        expected_result = "Estimated water requirement: 26 liters."
        confidence_score = 0.82
        risk_level = "Low"
        water_saving_estimate = "24% less water than traditional irrigation"
    else:
        status = "No Immediate Irrigation"
        reason = "Current conditions suggest that the crop remains within the recommended range."
        recommendation = "Monitor conditions for the next few hours and avoid unnecessary watering."
        expected_result = "Estimated water requirement: 8 liters."
        confidence_score = 0.74
        risk_level = "Low"
        water_saving_estimate = "12% less water than traditional irrigation"

    return {
        "recommendation_type": "Rule-Based Recommendation",
        "status": status,
        "reason": reason,
        "recommendation": recommendation,
        "expected_result": expected_result,
        "confidence_score": confidence_score,
        "risk_level": risk_level,
        "water_saving_estimate": water_saving_estimate,
    }
