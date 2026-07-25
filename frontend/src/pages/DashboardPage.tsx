import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Droplets, Thermometer, CloudSun, Gauge, TrendingUp } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { getDashboard } from '../services/api';
import { DashboardData } from '../types';

const statCards = [
  { key: 'total_farms', label: 'Total Farms', icon: Gauge },
  { key: 'active_irrigation_zones', label: 'Active Zones', icon: Droplets },
  { key: 'current_soil_moisture', label: 'Soil Moisture', icon: TrendingUp },
  { key: 'water_used_today', label: 'Water Used', icon: Droplets },
];

function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(({ data }) => setData(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading || !data) {
    return <div className="rounded-3xl border border-white/10 bg-white/10 p-8">Loading dashboard...</div>;
  }

  const chartData = Array.from({ length: 7 }, (_, index) => ({
    name: `Day ${index + 1}`,
    moisture: data.history.moisture[index],
    temperature: data.history.temperature[index],
    humidity: data.history.humidity[index],
    water: data.history.water[index],
  }));

  const getMetricValue = (key: string) => {
    switch (key) {
      case 'total_farms':
        return data.total_farms;
      case 'active_irrigation_zones':
        return data.active_irrigation_zones;
      case 'current_soil_moisture':
        return data.current_soil_moisture;
      case 'water_used_today':
        return data.water_used_today;
      default:
        return 0;
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map(({ key, label, icon: Icon }) => (
          <div key={key} className="rounded-3xl border border-white/10 bg-white/10 p-5 shadow-lg shadow-emerald-950/20 backdrop-blur">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">{label}</p>
              <div className="rounded-full bg-emerald-500/20 p-2 text-emerald-300"><Icon size={18} /></div>
            </div>
            <p className="mt-4 text-3xl font-semibold">
              {key === 'current_soil_moisture' ? `${getMetricValue(key)}%` : getMetricValue(key)}
            </p>
          </div>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Environmental Insights</h3>
              <p className="text-sm text-slate-400">Realtime simulation data from the farm network</p>
            </div>
            <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Live</div>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Area type="monotone" dataKey="moisture" stroke="#34d399" fillOpacity={1} fill="url(#colorMoisture)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">Current Conditions</h3>
          <div className="mt-4 space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-black/20 p-4">
              <div className="flex items-center gap-3"><Thermometer className="text-amber-400" /> Temperature</div>
              <span className="text-lg font-semibold">{data.current_temperature}°C</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-black/20 p-4">
              <div className="flex items-center gap-3"><CloudSun className="text-sky-400" /> Humidity</div>
              <span className="text-lg font-semibold">{data.humidity}%</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-black/20 p-4">
              <div className="flex items-center gap-3"><Droplets className="text-cyan-400" /> Rain Probability</div>
              <span className="text-lg font-semibold">{data.rain_probability}%</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">Water Consumption</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" strokeDasharray="3 3" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Line type="monotone" dataKey="water" stroke="#38bdf8" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">AI Recommendation Summary</h3>
          <div className="mt-4 rounded-2xl bg-emerald-500/10 p-4">
            <p className="text-sm text-emerald-300">Zone B needs attention</p>
            <p className="mt-2 text-lg font-semibold">Irrigation recommended for 18 minutes</p>
            <p className="mt-2 text-sm text-slate-400">Estimated water savings of 35% compared to traditional irrigation.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

export default DashboardPage;
