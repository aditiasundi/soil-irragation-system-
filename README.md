# SmartSoil AI

SmartSoil AI is a full-stack smart irrigation and crop monitoring platform with a polished dashboard, interactive 3D farm visualization, AI-based irrigation recommendations, and simulated IoT monitoring.

## Features
- Modern dashboard with KPI cards and charts
- Interactive 3D smart farm experience
- AI recommendation engine
- Irrigation control simulation
- Crop management and sensor monitoring
- Analytics and alerts
- FastAPI backend with SQLite demo data

## Tech Stack
- Frontend: React, Vite, TypeScript, Tailwind CSS, Framer Motion, Recharts, Three.js
- Backend: FastAPI, SQLAlchemy, Pydantic
- AI: lightweight rule-based recommendation engine

## Run Locally
### Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Demo Credentials
- Email: demo@smartsoil.ai
- Password: demo123

## API Overview
- GET /api/dashboard
- GET /api/sensors
- GET /api/zones
- GET /api/crops
- POST /api/ai/recommendation
- POST /api/irrigation/start
- POST /api/irrigation/stop

  ## author
  Aditi C Asundi
  
