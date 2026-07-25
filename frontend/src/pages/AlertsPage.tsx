import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BellRing, CheckCircle2, Trash2 } from 'lucide-react';
import { getAlerts } from '../services/api';
import { AlertItem } from '../types';

function AlertsPage() {
  const [alerts, setAlerts] = useState<AlertItem[]>([]);
  useEffect(() => {
    getAlerts().then(({ data }) => setAlerts(data));
  }, []);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-4">
        {alerts.map((alert) => (
          <div key={alert.id} className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-amber-500/20 p-3 text-amber-300"><BellRing size={18} /></div>
              <div>
                <p className="font-semibold">{alert.title}</p>
                <p className="text-sm text-slate-400">{alert.message}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="rounded-full bg-emerald-500/20 p-2 text-emerald-300"><CheckCircle2 size={16} /></button>
              <button className="rounded-full bg-rose-500/20 p-2 text-rose-300"><Trash2 size={16} /></button>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

export default AlertsPage;
