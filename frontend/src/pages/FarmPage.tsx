import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html } from '@react-three/drei';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sprout, Droplets, Eye, RotateCcw, ScanSearch, Waves } from 'lucide-react';

const zones = [
  { id: 1, name: 'Zone A', moisture: 72, status: 'Healthy', color: '#34d399' },
  { id: 2, name: 'Zone B', moisture: 38, status: 'Needs Irrigation', color: '#f59e0b' },
  { id: 3, name: 'Zone C', moisture: 18, status: 'Critical', color: '#ef4444' },
  { id: 4, name: 'Zone D', moisture: 65, status: 'Healthy', color: '#34d399' },
];

function FarmGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#7c4a12" />
    </mesh>
  );
}

function CropRows() {
  return (
    <group>
      {Array.from({ length: 4 }).map((_, i) => (
        <group key={i}>
          <mesh position={[i * 3 - 4.5, 0.2, -4]}>
            <boxGeometry args={[0.4, 0.8, 0.4]} />
            <meshStandardMaterial color="#2f6e3e" />
          </mesh>
          <mesh position={[i * 3 - 4.5, 0.65, -4]}>
            <boxGeometry args={[0.2, 1.2, 0.2]} />
            <meshStandardMaterial color="#4b7f3c" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

function IrrigationVisual({ active, selected }: { active: boolean; selected: number | null }) {
  const [, setPhase] = useState(0);
  useFrame(({ clock }) => {
    setPhase(clock.getElapsedTime());
  });

  return (
    <group>
      <mesh position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 2.5, 12]} />
        <meshStandardMaterial color="#93c5fd" emissive={active ? '#1d4ed8' : '#111827'} />
      </mesh>
      {active && (
        <mesh position={[0, 0.75, 0]}>
          <sphereGeometry args={[0.15, 12, 12]} />
          <meshStandardMaterial color="#60a5fa" emissive="#3b82f6" />
        </mesh>
      )}
      {active && (
        <mesh position={[0, 0.2, 0]}>
          <torusGeometry args={[0.35, 0.03, 12, 32]} />
          <meshStandardMaterial color="#bde0fe" />
        </mesh>
      )}
      {selected !== null && (
        <Html position={[0, 1.6, 0]}>
          <div className="rounded-full bg-black/70 px-2 py-1 text-[10px] text-white">{selected}</div>
        </Html>
      )}
    </group>
  );
}

function FarmPage() {
  const [selectedZone, setSelectedZone] = useState<number | null>(1);
  const [showSensors, setShowSensors] = useState(true);
  const [showIrrigation, setShowIrrigation] = useState(true);
  const [showWater, setShowWater] = useState(true);
  const [showLabels, setShowLabels] = useState(true);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="rounded-3xl border border-white/10 bg-white/10 p-4 backdrop-blur">
        <div className="flex flex-wrap items-center gap-2">
          <button className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm" onClick={() => setShowSensors(!showSensors)}><Eye size={16} className="mr-2 inline" />Toggle Sensors</button>
          <button className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm" onClick={() => setShowIrrigation(!showIrrigation)}><Droplets size={16} className="mr-2 inline" />Toggle Irrigation</button>
          <button className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm" onClick={() => setShowWater(!showWater)}><Waves size={16} className="mr-2 inline" />Toggle Water Flow</button>
          <button className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm" onClick={() => setShowLabels(!showLabels)}><ScanSearch size={16} className="mr-2 inline" />Toggle Labels</button>
          <button className="rounded-full border border-white/10 bg-black/20 px-3 py-2 text-sm" onClick={() => setSelectedZone(1)}><RotateCcw size={16} className="mr-2 inline" />Reset View</button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black/20 p-2">
          <Canvas camera={{ position: [7, 4.5, 7], fov: 50 }}>
            <ambientLight intensity={0.8} />
            <directionalLight position={[5, 8, 5]} intensity={1.3} />
            <FarmGround />
            <CropRows />
            {zones.map((zone) => (
              <group key={zone.id}>
                <mesh position={[(zone.id - 2.5) * 2.3, 0.35, -2]} onClick={() => setSelectedZone(zone.id)}>
                  <boxGeometry args={[1.7, 0.7, 1.7]} />
                  <meshStandardMaterial color={zone.color} />
                </mesh>
                {showLabels && <Html position={[(zone.id - 2.5) * 2.3, 1.1, -2]}><div className="rounded-full bg-black/70 px-2 py-1 text-[10px] text-white">{zone.name}</div></Html>}
              </group>
            ))}
            {showSensors && (
              <group>
                <mesh position={[-3.8, 0.7, 2.4]}><boxGeometry args={[0.18, 0.22, 0.18]} /><meshStandardMaterial color="#e2e8f0" /></mesh>
                <mesh position={[2.3, 0.7, 2.1]}><boxGeometry args={[0.18, 0.22, 0.18]} /><meshStandardMaterial color="#e2e8f0" /></mesh>
              </group>
            )}
            {showIrrigation && <IrrigationVisual active={showWater} selected={selectedZone} />}
            <OrbitControls enablePan enableZoom enableRotate />
          </Canvas>
        </div>

        <div className="space-y-4 rounded-3xl border border-white/10 bg-white/10 p-6 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-emerald-500/20 p-3 text-emerald-300"><Sprout size={20} /></div>
            <div>
              <h3 className="text-xl font-semibold">Farm Zone Details</h3>
              <p className="text-sm text-slate-400">Interactive 3D monitoring panel</p>
            </div>
          </div>
          {selectedZone ? (
            <div className="space-y-3 rounded-2xl bg-black/20 p-4">
              {zones.filter((zone) => zone.id === selectedZone).map((zone) => (
                <div key={zone.id}>
                  <p className="text-sm text-slate-400">{zone.name}</p>
                  <p className="text-2xl font-semibold">{zone.moisture}% soil moisture</p>
                  <p className="text-sm text-emerald-300">Status: {zone.status}</p>
                  <div className="mt-3 grid gap-2 text-sm">
                    <div className="flex justify-between"><span>Temperature</span><span>29°C</span></div>
                    <div className="flex justify-between"><span>Humidity</span><span>54%</span></div>
                    <div className="flex justify-between"><span>NPK</span><span>12-8-14</span></div>
                    <div className="flex justify-between"><span>Crop Type</span><span>Tomato</span></div>
                    <div className="flex justify-between"><span>Soil Type</span><span>Loamy</span></div>
                    <div className="flex justify-between"><span>Next Irrigation</span><span>18 min</span></div>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}

export default FarmPage;
