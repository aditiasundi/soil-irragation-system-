import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Wheat, Sprout, Droplets } from 'lucide-react';
import { getCrops } from '../services/api';
import { Crop } from '../types';

function CropsPage() {
  const [crops, setCrops] = useState<Crop[]>([]);
  useEffect(() => {
    getCrops().then(({ data }) => setCrops(data));
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {crops.map((crop) => (
          <div key={crop.id} className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">{crop.crop_type}</p>
                <h3 className="text-xl font-semibold">{crop.name}</h3>
              </div>
              <div className="rounded-full bg-emerald-500/20 p-3 text-emerald-300"><Sprout size={20} /></div>
            </div>
            <div className="mt-4 rounded-2xl bg-black/20 p-4">
              <p className="text-sm text-slate-400">Health status</p>
              <p className="text-lg font-semibold">{crop.health_status}</p>
              <div className="mt-3 flex items-center gap-2 text-sm text-slate-300"><Droplets size={16} /> {crop.irrigation_requirement}</div>
              <div className="mt-2 flex items-center gap-2 text-sm text-slate-300"><Wheat size={16} /> {crop.watering_frequency}</div>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default CropsPage;
