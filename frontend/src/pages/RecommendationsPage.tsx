import { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit } from 'lucide-react';
import { postRecommendation } from '../services/api';

function RecommendationsPage() {
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const { data } = await postRecommendation({
        soil_moisture: 34,
        temperature: 31,
        humidity: 42,
        rain_probability: 18,
        crop_type: 'Tomato',
        soil_type: 'Loamy',
        growth_stage: 'Flowering',
      });
      setResult(data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold">AI Irrigation Recommendation</h3>
            <p className="text-sm text-slate-400">Lightweight recommendation engine based on environmental conditions</p>
          </div>
          <button onClick={handleGenerate} className="rounded-full bg-emerald-500/20 px-4 py-2 text-emerald-300">Generate</button>
        </div>
        <div className="mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-500/10 p-6">
          <div className="flex items-center gap-3"><BrainCircuit className="text-emerald-300" /><h4 className="text-lg font-semibold">Intelligent recommendation engine</h4></div>
          {loading ? <p className="mt-3 text-sm text-slate-300">Generating insight...</p> : result ? (
            <div className="mt-4 space-y-2 text-sm text-slate-200">
              <p><span className="font-semibold">Type:</span> {result.recommendation_type}</p>
              <p><span className="font-semibold">Status:</span> {result.status}</p>
              <p><span className="font-semibold">Reason:</span> {result.reason}</p>
              <p><span className="font-semibold">Recommendation:</span> {result.recommendation}</p>
              <p><span className="font-semibold">Expected Result:</span> {result.expected_result}</p>
              <p><span className="font-semibold">Confidence:</span> {result.confidence_score}</p>
              <p><span className="font-semibold">Risk:</span> {result.risk_level}</p>
              <p><span className="font-semibold">Water Savings:</span> {result.water_saving_estimate}</p>
            </div>
          ) : <p className="mt-3 text-sm text-slate-300">Use the generate button to request an AI recommendation.</p>}
        </div>
      </div>
    </motion.div>
  );
}

export default RecommendationsPage;
