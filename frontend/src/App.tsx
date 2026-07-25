import { Routes, Route, NavLink } from 'react-router-dom';
import { LayoutDashboard, Sprout, Droplets, Wheat, RadioTower, BrainCircuit, BarChart3, BellRing, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';
import DashboardPage from './pages/DashboardPage';
import FarmPage from './pages/FarmPage';
import IrrigationPage from './pages/IrrigationPage';
import CropsPage from './pages/CropsPage';
import SensorsPage from './pages/SensorsPage';
import RecommendationsPage from './pages/RecommendationsPage';
import AnalyticsPage from './pages/AnalyticsPage';
import AlertsPage from './pages/AlertsPage';

const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/farm', label: '3D Smart Farm', icon: Sprout },
  { to: '/irrigation', label: 'Irrigation Control', icon: Droplets },
  { to: '/crops', label: 'Crop Management', icon: Wheat },
  { to: '/sensors', label: 'Sensors', icon: RadioTower },
  { to: '/recommendations', label: 'AI Recommendations', icon: BrainCircuit },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/alerts', label: 'Alerts', icon: BellRing },
  { to: '/settings', label: 'Settings', icon: Settings },
];

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(51,107,65,0.2),_transparent_30%),linear-gradient(135deg,#07140d_0%,#0d2f1d_100%)] text-slate-100">
      <div className="flex flex-col lg:flex-row">
        <aside className="hidden lg:flex w-72 flex-col border-r border-white/10 bg-black/20 p-6 backdrop-blur">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold">🌱 SmartSoil AI</h1>
            <p className="mt-2 text-sm text-slate-400">Intelligent irrigation and crop monitoring</p>
          </div>
          <nav className="space-y-2">
            {navItems.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${isActive ? 'bg-emerald-500/20 text-emerald-300' : 'hover:bg-white/10'}`}
              >
                <Icon size={18} />
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <div className="flex-1">
          <header className="flex items-center justify-between border-b border-white/10 bg-black/10 px-4 py-4 backdrop-blur lg:px-8">
            <div>
              <p className="text-sm text-emerald-300">Demo mode active</p>
              <h2 className="text-xl font-semibold">Smart Irrigation Command Center</h2>
            </div>
            <button className="rounded-full border border-white/10 p-3 lg:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </header>

          {mobileOpen && (
            <div className="border-b border-white/10 bg-black/20 p-4 lg:hidden">
              <nav className="grid gap-2">
                {navItems.map(({ to, label, icon: Icon }) => (
                  <NavLink key={to} to={to} className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm hover:bg-white/10" onClick={() => setMobileOpen(false)}>
                    <Icon size={18} />
                    {label}
                  </NavLink>
                ))}
              </nav>
            </div>
          )}

          <main className="p-4 lg:p-8">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/farm" element={<FarmPage />} />
              <Route path="/irrigation" element={<IrrigationPage />} />
              <Route path="/crops" element={<CropsPage />} />
              <Route path="/sensors" element={<SensorsPage />} />
              <Route path="/recommendations" element={<RecommendationsPage />} />
              <Route path="/analytics" element={<AnalyticsPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/settings" element={<div className="rounded-3xl border border-white/10 bg-white/10 p-8">Settings panel is ready for further configuration.</div>} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
