import { useState } from 'react';
import { motion } from 'framer-motion';
import { Power, PauseCircle, TimerReset, ShieldAlert } from 'lucide-react';
import { startIrrigation, stopIrrigation } from '../services/api';

function IrrigationPage() {
  const [status, setStatus] = useState<'Running' | 'Stopped'>('Running');
  const [message, setMessage] = useState('Pump is active and watering the selected zones.');

  const handleStart = async () => {
    try {
      await startIrrigation();
      setStatus('Running');
      setMessage('Irrigation has started successfully.');
    } catch {
      setMessage('Unable to contact the backend service.');
    }
  };

  const handleStop = async () => {
    try {
      await stopIrrigation();
      setStatus('Stopped');
      setMessage('Irrigation stopped.');
    } catch {
      setMessage('Unable to stop irrigation.');
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1fr_0.7fr]">
        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold">Smart Irrigation Control</h3>
              <p className="text-sm text-slate-400">Manual and automated control system</p>
            </div>
            <div className={`rounded-full px-3 py-1 text-sm ${status === 'Running' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/20 text-amber-300'}`}>{status}</div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <button onClick={handleStart} className="rounded-2xl bg-emerald-500/20 p-4 text-left">
              <Power className="mb-3 text-emerald-300" />
              <p className="font-semibold">Start Irrigation</p>
              <p className="text-sm text-slate-400">Begin watering across active zones</p>
            </button>
            <button onClick={handleStop} className="rounded-2xl bg-amber-500/20 p-4 text-left">
              <PauseCircle className="mb-3 text-amber-300" />
              <p className="font-semibold">Stop Irrigation</p>
              <p className="text-sm text-slate-400">Pause irrigation immediately</p>
            </button>
            <button className="rounded-2xl bg-sky-500/20 p-4 text-left">
              <TimerReset className="mb-3 text-sky-300" />
              <p className="font-semibold">Schedule Irrigation</p>
              <p className="text-sm text-slate-400">Plan watering windows</p>
            </button>
            <button className="rounded-2xl bg-rose-500/20 p-4 text-left">
              <ShieldAlert className="mb-3 text-rose-300" />
              <p className="font-semibold">Emergency Stop</p>
              <p className="text-sm text-slate-400">Shut down irrigation instantly</p>
            </button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <h3 className="text-xl font-semibold">System Status</h3>
          <div className="mt-4 space-y-3 rounded-2xl bg-black/20 p-4 text-sm">
            <div className="flex justify-between"><span>Pump Status</span><span className="text-emerald-300">Running</span></div>
            <div className="flex justify-between"><span>Valve Status</span><span className="text-emerald-300">Open</span></div>
            <div className="flex justify-between"><span>Water Flow Rate</span><span>18 L/min</span></div>
            <div className="flex justify-between"><span>Current Duration</span><span>14 min</span></div>
            <div className="flex justify-between"><span>Water Consumed</span><span>42 L</span></div>
          </div>
          <div className="mt-4 rounded-2xl bg-emerald-500/10 p-4 text-sm text-emerald-300">{message}</div>
        </div>
      </div>
    </motion.div>
  );
}

export default IrrigationPage;
