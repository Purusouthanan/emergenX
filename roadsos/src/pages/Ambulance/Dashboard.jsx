// src/pages/Ambulance/Dashboard.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { emergencyCases } from '../../data/mockData';

const priorityConfig = {
  CRITICAL: { color: 'text-sos-red', bg: 'border-sos-red/20 bg-sos-red/5', glow: true, glowColor: 'red' },
  HIGH: { color: 'text-orange-400', bg: 'border-orange-500/20 bg-orange-500/5', glow: false },
  MEDIUM: { color: 'text-sos-yellow', bg: 'border-sos-yellow/20 bg-sos-yellow/5', glow: false },
};

export default function AmbulanceDashboard() {
  const navigate = useNavigate();

  const handleAccept = (caseId) => {
    navigate('/ambulance/active');
  };

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14">
        <div className="max-w-3xl mx-auto px-4 py-8 animate-fade-in">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="data-label">AMBULANCE OPERATOR</span>
                <span className="w-1 h-1 rounded-full bg-sos-muted" />
                <span className="font-mono text-[10px] text-sos-yellow tracking-wider">● ON DUTY</span>
              </div>
              <h1 className="font-display text-4xl text-white tracking-wider">EMERGENCY QUEUE</h1>
            </div>
            <div className="text-right hidden sm:block">
              <p className="font-mono text-2xl font-bold text-sos-red">{emergencyCases.length}</p>
              <p className="data-label">PENDING CASES</p>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            {[
              { label: 'CRITICAL', count: 1, color: 'text-sos-red', border: 'border-sos-red/20' },
              { label: 'HIGH PRIORITY', count: 1, color: 'text-orange-400', border: 'border-orange-500/20' },
              { label: 'MEDIUM', count: 1, color: 'text-sos-yellow', border: 'border-sos-yellow/20' },
            ].map(({ label, count, color, border }) => (
              <div key={label} className={`bg-sos-card border ${border} rounded-xl p-3 text-center`}>
                <p className={`font-mono font-bold text-xl ${color}`}>{count}</p>
                <p className="data-label mt-0.5">{label}</p>
              </div>
            ))}
          </div>

          {/* Case List */}
          <div className="space-y-4">
            {emergencyCases.map((c, index) => {
              const config = priorityConfig[c.priority] || priorityConfig.MEDIUM;
              return (
                <div
                  key={c.id}
                  className={`bg-sos-card border rounded-2xl overflow-hidden transition-all duration-200 hover:translate-y-[-2px] ${config.bg} animate-slide-up`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Priority header bar */}
                  <div className={`px-5 py-2.5 flex items-center justify-between border-b border-sos-border/50`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full bg-current ${config.color} animate-pulse`} />
                      <span className={`font-mono text-xs font-bold tracking-widest ${config.color}`}>
                        {c.priority} PRIORITY
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-sos-muted">{c.reportedAt}</span>
                      <span className="font-mono text-[10px] text-sos-muted">·</span>
                      <span className="font-mono text-[10px] text-sos-muted">{c.id}</span>
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-start gap-4">
                      {/* Injury icon */}
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 border ${config.bg}`}>
                        🤕
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Victim & Injury */}
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <h3 className="text-white font-bold text-base">{c.victimName}</h3>
                            <p className={`font-semibold text-sm ${config.color}`}>{c.injuryType}</p>
                          </div>
                          {c.imageAvailable && (
                            <span className="flex items-center gap-1 text-sos-accent font-mono text-[10px] bg-sos-accent/10 border border-sos-accent/20 px-2 py-1 rounded-full flex-shrink-0">
                              <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
                              </svg>
                              IMAGE
                            </span>
                          )}
                        </div>

                        {/* Location */}
                        <div className="flex items-center gap-1.5 text-sos-muted text-xs mb-2">
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                          </svg>
                          <span className="font-mono">{c.location}</span>
                        </div>

                        {/* Metadata row */}
                        <div className="flex items-center gap-4 flex-wrap">
                          <div className="flex items-center gap-1">
                            <span className="data-label">DISTANCE:</span>
                            <span className="font-mono text-xs text-sos-accent">{c.distance}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="data-label">AI:</span>
                            <span className="font-mono text-xs text-sos-green">{c.aiConfidence}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <span className="data-label">AGE:</span>
                            <span className="font-mono text-xs text-sos-text">{c.victimAge}y</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 mt-4 pt-4 border-t border-sos-border/50">
                      <Button
                        variant="primary"
                        size="md"
                        onClick={() => handleAccept(c.id)}
                        fullWidth
                        icon={
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                          </svg>
                        }
                      >
                        ACCEPT CASE
                      </Button>
                      <Button variant="secondary" size="md">
                        DETAILS
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
