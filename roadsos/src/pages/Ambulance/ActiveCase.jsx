// src/pages/Ambulance/ActiveCase.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { activeCase } from '../../data/mockData';

export default function ActiveCase() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14">
        <div className="max-w-3xl mx-auto px-4 py-8 animate-slide-up">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <button onClick={() => navigate('/ambulance')} className="data-label hover:text-sos-text transition-colors flex items-center gap-1">
                  ← QUEUE
                </button>
                <span className="w-1 h-1 rounded-full bg-sos-muted" />
                <span className="font-mono text-[10px] text-sos-red tracking-wider">ACTIVE CASE</span>
              </div>
              <h1 className="font-display text-4xl text-white tracking-wider">CASE {activeCase.id}</h1>
            </div>
            <StatusBadge status="emergency" size="lg" />
          </div>

          {/* CRITICAL alert bar */}
          <div className="bg-sos-red/10 border border-sos-red/30 rounded-xl p-3 mb-5 flex items-center gap-3">
            <div className="w-2 h-8 bg-sos-red rounded-full animate-pulse flex-shrink-0" />
            <div>
              <p className="text-sos-red font-bold font-mono text-sm tracking-wider">⚠ CRITICAL PRIORITY — PROCEED IMMEDIATELY</p>
              <p className="text-sos-muted text-xs font-mono mt-0.5">Case accepted at 09:44 AM · You are the assigned unit</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">

            {/* Victim Info */}
            <Card glow glowColor="red">
              <Card.Header>
                <Card.Title className="font-display text-lg tracking-widest">VICTIM INFO</Card.Title>
              </Card.Header>
              <Card.Body className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sos-red/10 border border-sos-red/20 flex items-center justify-center text-2xl">
                    🤕
                  </div>
                  <div>
                    <p className="text-white font-bold">{activeCase.victimName}</p>
                    <p className="data-label">AGE: {activeCase.victimAge}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="bg-sos-surface rounded-lg p-2.5">
                    <p className="data-label mb-0.5">INJURY TYPE</p>
                    <p className="text-sos-red font-bold text-sm">{activeCase.injuryType}</p>
                  </div>
                  <div className="bg-sos-surface rounded-lg p-2.5">
                    <p className="data-label mb-0.5">SEVERITY</p>
                    <p className="text-sos-red font-bold text-sm">{activeCase.priority}</p>
                  </div>
                  <div className="bg-sos-surface rounded-lg p-2.5">
                    <p className="data-label mb-0.5">CONTACT</p>
                    <a href={`tel:${activeCase.phone}`} className="font-mono text-sm text-sos-accent hover:underline">{activeCase.phone}</a>
                  </div>
                </div>

                <div className="bg-sos-surface rounded-lg p-2.5">
                  <p className="data-label mb-0.5">PICKUP LOCATION</p>
                  <p className="text-sos-text text-sm">{activeCase.location}</p>
                  <p className="font-mono text-xs text-sos-accent mt-0.5">{activeCase.coordinates}</p>
                </div>
              </Card.Body>
            </Card>

            {/* Route & Hospital */}
            <Card>
              <Card.Header>
                <div className="flex items-center justify-between">
                  <Card.Title className="font-display text-lg tracking-widest">DESTINATION</Card.Title>
                  <StatusBadge status="active" customLabel="READY" />
                </div>
              </Card.Header>
              <Card.Body className="space-y-3">
                <div>
                  <p className="data-label mb-1">HOSPITAL</p>
                  <p className="text-white font-bold text-sm">{activeCase.hospital.name}</p>
                  <p className="text-sos-muted text-xs mt-0.5">{activeCase.hospital.address}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-sos-surface rounded-lg p-2.5">
                    <p className="data-label mb-1">ROUTE DIST.</p>
                    <p className="font-mono font-bold text-sos-accent text-sm">{activeCase.routeDistance}</p>
                  </div>
                  <div className="bg-sos-surface rounded-lg p-2.5">
                    <p className="data-label mb-1">ETA</p>
                    <p className="font-mono font-bold text-sos-green text-sm">{activeCase.routeETA}</p>
                  </div>
                </div>

                <div className="bg-sos-surface rounded-lg p-2.5">
                  <p className="data-label mb-1">ROUTE</p>
                  <p className="font-mono text-xs text-sos-text">{activeCase.route}</p>
                </div>

                <div className="bg-sos-surface rounded-lg p-2.5">
                  <p className="data-label mb-1">HOSPITAL CONTACT</p>
                  <p className="font-mono text-sm text-sos-accent">{activeCase.hospital.phone}</p>
                </div>

                <div className="flex items-center gap-2 text-sos-green text-xs">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                  ICU bed pre-reserved · Trauma team alerted
                </div>
              </Card.Body>
            </Card>
          </div>

          {/* Map Placeholder */}
          <Card padding={false} className="mb-5 overflow-hidden">
            <div className="px-5 py-3 border-b border-sos-border flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
                <span className="font-mono text-xs text-sos-muted tracking-wider">NAVIGATION · ROUTE ACTIVE</span>
              </div>
              <span className="font-mono text-xs text-sos-yellow">{activeCase.routeETA} remaining</span>
            </div>

            <div className="relative" style={{ height: '220px' }}>
              <div className="absolute inset-0 bg-[#0d1520]"
                   style={{
                     backgroundImage: `
                       linear-gradient(rgba(30,45,69,0.5) 1px, transparent 1px),
                       linear-gradient(90deg, rgba(30,45,69,0.5) 1px, transparent 1px)
                     `,
                     backgroundSize: '25px 25px'
                   }}
              />

              {/* Fake roads */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 600 220" preserveAspectRatio="none">
                {/* Main road */}
                <path d="M 30 110 Q 150 105 300 90 Q 420 78 570 70" stroke="#1e3a5f" strokeWidth="18" fill="none" />
                <path d="M 30 110 Q 150 105 300 90 Q 420 78 570 70" stroke="#0d2440" strokeWidth="14" fill="none" />
                {/* Active route overlay */}
                <path d="M 60 108 Q 180 102 300 90" stroke="#e63946" strokeWidth="4" fill="none" strokeDasharray="12,5" opacity="0.9" />
                {/* Side roads */}
                <line x1="200" y1="0" x2="200" y2="220" stroke="#1e2d45" strokeWidth="8" />
                <line x1="400" y1="0" x2="400" y2="220" stroke="#1e2d45" strokeWidth="6" />
                <line x1="0" y1="160" x2="600" y2="160" stroke="#1e2d45" strokeWidth="5" />
              </svg>

              {/* Pickup marker */}
              <div className="absolute" style={{ top: '43%', left: '8%' }}>
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-sos-yellow border-2 border-white shadow-lg flex items-center justify-center text-base">🚑</div>
                  <div className="absolute inset-0 rounded-full bg-sos-yellow/30 animate-ping" />
                </div>
              </div>

              {/* Hospital destination */}
              <div className="absolute" style={{ top: '25%', right: '8%' }}>
                <div className="w-9 h-9 rounded-full bg-sos-accent border-2 border-white shadow-lg flex items-center justify-center text-base">🏥</div>
              </div>

              {/* Victim location */}
              <div className="absolute" style={{ top: '35%', left: '25%' }}>
                <div className="relative">
                  <div className="w-7 h-7 rounded-full bg-sos-red border-2 border-white flex items-center justify-center text-sm">📍</div>
                  <div className="absolute inset-0 rounded-full bg-sos-red/30 animate-ping-slow" />
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-sos-bg/80 backdrop-blur-sm border border-sos-border rounded-lg px-3 py-1.5 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1 bg-sos-red rounded" />
                  <span className="font-mono text-[9px] text-sos-muted">TO VICTIM</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-1 bg-sos-accent rounded" />
                  <span className="font-mono text-[9px] text-sos-muted">TO HOSPITAL</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="success" size="lg" fullWidth>
              ✓ MARK ARRIVED
            </Button>
            <Button variant="warning" size="lg" fullWidth>
              📞 CALL HOSPITAL
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
