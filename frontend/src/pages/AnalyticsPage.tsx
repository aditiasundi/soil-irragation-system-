import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const data = [
  { name: 'Tomato', water: 780 },
  { name: 'Maize', water: 650 },
  { name: 'Wheat', water: 600 },
  { name: 'Rice', water: 810 },
];

function AnalyticsPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur"><p className="text-sm text-slate-400">Total Water Consumed</p><p className="mt-2 text-3xl font-semibold">2840 L</p></div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur"><p className="text-sm text-slate-400">Estimated Water Saved</p><p className="mt-2 text-3xl font-semibold">1450 L</p></div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur"><p className="text-sm text-slate-400">Irrigation Efficiency</p><p className="mt-2 text-3xl font-semibold">87%</p></div>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">Water Usage by Crop</h3>
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={data}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip />
              <Bar dataKey="water" fill="#34d399" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">Traditional vs Smart Irrigation</h3>
          <div className="mt-4 rounded-2xl bg-black/20 p-4 text-sm">
            <div className="flex justify-between"><span>Traditional</span><span>1000 L / day</span></div>
            <div className="mt-2 flex justify-between"><span>Smart</span><span>650 L / day</span></div>
            <div className="mt-2 flex justify-between text-emerald-300"><span>Estimated Saving</span><span>350 L / day</span></div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default AnalyticsPage;
