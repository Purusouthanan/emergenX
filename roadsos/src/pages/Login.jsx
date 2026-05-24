// src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';

const roleRoutes = {
  victim: '/victim/sos',
  ambulance: '/ambulance',
  hospital: '/hospital',
};

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', role: 'victim' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      navigate(roleRoutes[form.role]);
    }, 1200);
  };

  const demoLogin = (role) => {
    setForm({ email: `demo@${role}.roadsos.ai`, password: 'demo1234', role });
    setLoading(true);
    setTimeout(() => navigate(roleRoutes[role]), 1000);
  };

  return (
    <div className="min-h-screen grid-bg flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sos-red/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sos-accent/5 rounded-full blur-3xl" />
        {/* Corner decorations */}
        <div className="absolute top-4 left-4 w-16 h-16 border-l-2 border-t-2 border-sos-red/30" />
        <div className="absolute top-4 right-4 w-16 h-16 border-r-2 border-t-2 border-sos-red/30" />
        <div className="absolute bottom-4 left-4 w-16 h-16 border-l-2 border-b-2 border-sos-red/30" />
        <div className="absolute bottom-4 right-4 w-16 h-16 border-r-2 border-b-2 border-sos-red/30" />
      </div>

      <div className="w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-sos-red/20 border border-sos-red/30 mb-5 relative">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-sos-red">
              <path d="M12 2L13.09 8.26L19 7L15.45 12L19 17L13.09 15.74L12 22L10.91 15.74L5 17L8.55 12L5 7L10.91 8.26L12 2Z" fill="currentColor" />
            </svg>
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-sos-green animate-ping-slow border-2 border-sos-bg" />
          </div>

          <h1 className="font-display text-5xl tracking-widest text-white mb-1">
            ROAD<span className="text-sos-red">SOS</span>
          </h1>
          <p className="font-mono text-xs tracking-[0.2em] text-sos-muted uppercase">
            AI Emergency Response System
          </p>
          <div className="mt-2 flex items-center justify-center gap-2 text-sos-green">
            <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
            <span className="font-mono text-[10px] tracking-widest">ALL SYSTEMS OPERATIONAL</span>
          </div>
        </div>

        {/* Login Card */}
        <div className="bg-sos-card border border-sos-border rounded-2xl p-7 shadow-2xl shadow-black/50 relative">
          {/* Top accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-transparent via-sos-red to-transparent" />

          <h2 className="font-mono text-xs tracking-[0.2em] text-sos-muted uppercase mb-6 text-center">
            ── SECURE ACCESS ──
          </h2>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-lg bg-sos-red/10 border border-sos-red/30 text-sos-red text-sm font-mono">
              ⚠ {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label className="data-label block mb-1.5">Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="operator@roadsos.ai"
                className="w-full bg-sos-surface border border-sos-border rounded-lg px-4 py-3
                           text-sos-text placeholder-sos-muted/50 font-mono text-sm
                           focus:outline-none focus:border-sos-red/60 focus:ring-1 focus:ring-sos-red/30
                           transition-colors"
              />
            </div>

            {/* Password */}
            <div>
              <label className="data-label block mb-1.5">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="w-full bg-sos-surface border border-sos-border rounded-lg px-4 py-3
                           text-sos-text placeholder-sos-muted/50 font-mono text-sm
                           focus:outline-none focus:border-sos-red/60 focus:ring-1 focus:ring-sos-red/30
                           transition-colors"
              />
            </div>

            {/* Role */}
            <div>
              <label className="data-label block mb-1.5">Access Role</label>
              <select
                name="role"
                value={form.role}
                onChange={handleChange}
                className="w-full bg-sos-surface border border-sos-border rounded-lg px-4 py-3
                           text-sos-text font-mono text-sm
                           focus:outline-none focus:border-sos-red/60 focus:ring-1 focus:ring-sos-red/30
                           transition-colors cursor-pointer"
              >
                <option value="victim">🚨 Victim / Bystander</option>
                <option value="ambulance">🚑 Ambulance Operator</option>
                <option value="hospital">🏥 Hospital Command</option>
              </select>
            </div>

            {/* Login Button */}
            <Button
              variant="primary"
              size="lg"
              fullWidth
              disabled={loading}
              className="mt-2"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  AUTHENTICATING...
                </span>
              ) : (
                'ACCESS SYSTEM →'
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-sos-border" />
            <span className="font-mono text-[10px] text-sos-muted tracking-widest">DEMO ACCESS</span>
            <div className="flex-1 h-px bg-sos-border" />
          </div>

          {/* Demo quick-login buttons */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { role: 'victim', label: 'Victim', icon: '🚨', color: 'text-sos-red border-sos-red/20 hover:border-sos-red/50 hover:bg-sos-red/10' },
              { role: 'ambulance', label: 'Ambulance', icon: '🚑', color: 'text-sos-yellow border-sos-yellow/20 hover:border-sos-yellow/50 hover:bg-sos-yellow/10' },
              { role: 'hospital', label: 'Hospital', icon: '🏥', color: 'text-sos-accent border-sos-accent/20 hover:border-sos-accent/50 hover:bg-sos-accent/10' },
            ].map(({ role, label, icon, color }) => (
              <button
                key={role}
                onClick={() => demoLogin(role)}
                disabled={loading}
                className={`flex flex-col items-center gap-1 py-2.5 px-2 rounded-lg border font-mono text-[10px] tracking-wider transition-all ${color} disabled:opacity-40 disabled:cursor-not-allowed`}
              >
                <span className="text-lg">{icon}</span>
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Footer */}
        <p className="text-center font-mono text-[10px] text-sos-muted mt-5 tracking-widest">
          ROADSOS AI v2.4 · SECURED · Chennai Emergency Network
        </p>
      </div>
    </div>
  );
}
