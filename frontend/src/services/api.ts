import axios from 'axios';

const api = axios.create({
  baseURL: (globalThis as { __APP_API_URL__?: string }).__APP_API_URL__ || 'http://127.0.0.1:8001',
});

export const getDashboard = () => api.get('/api/dashboard');
export const getSensors = () => api.get('/api/sensors');
export const getZones = () => api.get('/api/zones');
export const getCrops = () => api.get('/api/crops');
export const getAlerts = () => api.get('/api/alerts');
export const getAnalytics = () => api.get('/api/analytics');
export const postRecommendation = (payload: unknown) => api.post('/api/ai/recommendation', payload);
export const startIrrigation = () => api.post('/api/irrigation/start');
export const stopIrrigation = () => api.post('/api/irrigation/stop');
export const login = (email: string, password: string) => api.post('/api/auth/login', { email, password });
export const register = (email: string, password: string) => api.post('/api/auth/register', { email, password });
export default api;
