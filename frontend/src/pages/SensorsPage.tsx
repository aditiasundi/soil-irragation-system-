import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { RadioTower, BatteryCharging, RefreshCw } from 'lucide-react';
import { getSensors } from '../services/api';
import { Sensor } from '../types';

function SensorsPage() {
  const [sensors, setSensors] = useState<Sensor[]>([]);
  useEffect(() => {
    getSensors().then(({ data }) => setSensors(data));
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">Sensor Monitoring</h3>
            <p className="text-sm text-slate-400">Simulation mode is active and values update in real time</p>
          </div>
          <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Simulation Mode</div>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {sensors.map((sensor) => (
          <div key={sensor.id} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">{sensor.sensor_type}</p>
                <h3 className="text-lg font-semibold">{sensor.name}</h3>
              </div>
              <div className="rounded-full bg-emerald-500/20 p-3 text-emerald-300"><RadioTower size={18} /></div>
            </div>
            <div className="mt-4 rounded-2xl bg-black/20 p-4">
              <div className="flex justify-between text-sm"><span>Status</span><span className="text-emerald-300">{sensor.status}</span></div>
              <div className="mt-2 flex justify-between text-sm"><span>Current Value</span><span>{sensor.value}{sensor.unit}</span></div>
              <div className="mt-2 flex justify-between text-sm"><span>Battery</span><span className="flex items-center gap-1"><BatteryCharging size={14} /> {sensor.battery}%</span></div>
              <div className="mt-2 flex justify-between text-sm"><span>Last Updated</span><span className="flex items-center gap-1"><RefreshCw size={14} /> {sensor.last_updated}</span></div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default SensorsPage;
