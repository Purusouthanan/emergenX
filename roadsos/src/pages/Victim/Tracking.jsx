// src/pages/Victim/Tracking.jsx
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import StatusBadge from '../../components/StatusBadge';
import { trackingData, aiResult } from '../../data/mockData';

export default function Tracking() {
  const navigate = useNavigate();
  const [eta, setEta] = useState(6);
  const [progress, setProgress] = useState(55);

  // Simulate ETA countdown
  useEffect(() => {
    const timer = setInterval(() => {
      setEta((prev) => {
        if (prev <= 1) { clearInterval(timer); return 0; }
        return prev - 1;
      });
      setProgress((prev) => Math.min(prev + 5, 100));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14">
        <div className="max-w-2xl mx-auto px-4 py-8 animate-slide-up">

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="data-label">LIVE TRACKING</span>
                <span className="w-1 h-1 rounded-full bg-sos-muted" />
                <span className="font-mono text-[10px] text-sos-accent tracking-wider">REAL-TIME</span>
              </div>
              <h1 className="font-display text-4xl text-white tracking-wider">AMBULANCE TRACKING</h1>
            </div>
            <StatusBadge status="en route" size="lg" />
          </div>

          {/* ETA Hero Card */}
          <div className="bg-gradient-to-br from-sos-card to-sos-surface border border-sos-green/20 rounded-2xl p-6 mb-5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-sos-green/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <p className="data-label mb-2">ESTIMATED ARRIVAL</p>
              <div className="flex items-end gap-3 mb-4">
                <span className="font-display text-7xl text-sos-green leading-none">{eta}</span>
                <span className="font-mono text-lg text-sos-muted pb-2">minutes</span>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-sos-border rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-sos-red via-sos-yellow to-sos-green rounded-full transition-all duration-1000"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex justify-between">
                <span className="font-mono text-[10px] text-sos-muted">DISPATCHED</span>
                <span className="font-mono text-[10px] text-sos-muted">ARRIVAL</span>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative rounded-2xl overflow-hidden mb-5 border border-sos-border" style={{ height: '200px' }}>
            {/* Fake map background */}
            <div className="absolute inset-0 bg-[#0d1520]"
                 style={{
                   backgroundImage: `
                     linear-gradient(rgba(30,45,69,0.6) 1px, transparent 1px),
                     linear-gradient(90deg, rgba(30,45,69,0.6) 1px, transparent 1px)
                   `,
                   backgroundSize: '30px 30px'
                 }}
            />

            {/* Fake roads */}
            <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 200" preserveAspectRatio="none">
              <line x1="0" y1="100" x2="400" y2="100" stroke="#38bdf8" strokeWidth="3" strokeDasharray="10,5" />
              <line x1="200" y1="0" x2="200" y2="200" stroke="#38bdf8" strokeWidth="2" strokeDasharray="8,4" />
              <line x1="0" y1="50" x2="300" y2="150" stroke="#1e2d45" strokeWidth="4" />
              <line x1="100" y1="0" x2="400" y2="120" stroke="#1e2d45" strokeWidth="3" />
            </svg>

            {/* Ambulance marker (animated) */}
            <div className="absolute animate-pulse" style={{ top: '45%', left: '42%' }}>
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-sos-yellow border-2 border-white shadow-lg flex items-center justify-center text-sm">🚑</div>
                <div className="absolute inset-0 rounded-full bg-sos-yellow/30 animate-ping" />
              </div>
            </div>

            {/* Victim/destination marker */}
            <div className="absolute" style={{ top: '35%', right: '20%' }}>
              <div className="relative">
                <div className="w-8 h-8 rounded-full bg-sos-red border-2 border-white shadow-lg flex items-center justify-center text-sm">📍</div>
                <div className="absolute inset-0 rounded-full bg-sos-red/30 animate-ping-slow" />
              </div>
            </div>

            {/* Route line */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 200">
              <path
                d="M 168 93 Q 220 80 310 75"
                stroke="#e63946"
                strokeWidth="2"
                fill="none"
                strokeDasharray="8,4"
                opacity="0.8"
              />
            </svg>

            {/* Map overlay label */}
            <div className="absolute bottom-3 left-3 bg-sos-bg/80 backdrop-blur-sm border border-sos-border rounded-lg px-3 py-1.5">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
                <span className="font-mono text-[10px] text-sos-muted tracking-wider">LIVE MAP · Chennai Emergency Grid</span>
              </div>
            </div>

            {/* Map attribution */}
            <div className="absolute top-3 right-3 bg-sos-bg/80 backdrop-blur-sm border border-sos-border rounded-lg px-2 py-1">
              <span className="font-mono text-[9px] text-sos-muted">ROADSOS MAPS v2</span>
            </div>
          </div>

          {/* Driver & Vehicle Info */}
          <Card className="mb-4">
            <Card.Header>
              <Card.Title className="font-display text-lg tracking-widest">AMBULANCE DETAILS</Card.Title>
            </Card.Header>
            <Card.Body>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-sos-yellow/10 border border-sos-yellow/20 flex items-center justify-center text-2xl">
                  🚑
                </div>
                <div>
                  <p className="text-white font-bold">{trackingData.driverName}</p>
                  <p className="data-label">PARAMEDIC DRIVER</p>
                </div>
                <div className="ml-auto">
                  <a
                    href={`tel:${trackingData.driverPhone}`}
                    className="flex items-center gap-1.5 text-sos-green font-mono text-xs border border-sos-green/30 bg-sos-green/10 hover:bg-sos-green/20 rounded-lg px-3 py-2 transition-colors"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                    </svg>
                    CALL
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'AMBULANCE ID', value: trackingData.ambulanceId },
                  { label: 'VEHICLE NO.', value: trackingData.vehicleNumber },
                  { label: 'CURRENT LOCATION', value: trackingData.currentLocation },
                  { label: 'SPEED', value: trackingData.speed },
                ].map(({ label, value }) => (
                  <div key={label} className="bg-sos-surface rounded-lg p-3">
                    <p className="data-label mb-1">{label}</p>
                    <p className="font-mono text-sm text-sos-text">{value}</p>
                  </div>
                ))}
              </div>
            </Card.Body>
          </Card>

          {/* Hospital Info */}
          <Card>
            <Card.Body>
              <div className="flex items-center justify-between">
                <div>
                  <p className="data-label mb-1">DESTINATION HOSPITAL</p>
                  <p className="text-white font-bold">{aiResult.suggestedHospital.name}</p>
                  <p className="text-sos-muted text-xs mt-0.5">Trauma Center · ICU Ready</p>
                </div>
                <StatusBadge status="active" customLabel="CONFIRMED" />
              </div>
            </Card.Body>
          </Card>

        </div>
      </div>
    </div>
  );
}
