// src/pages/Victim/Result.jsx
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { aiResult } from '../../data/mockData';

export default function Result() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14">
        <div className="max-w-2xl mx-auto px-4 py-8 animate-slide-up">

          {/* Header */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-1">
              <span className="data-label">AI ANALYSIS</span>
              <span className="w-1 h-1 rounded-full bg-sos-muted" />
              <span className="font-mono text-[10px] text-sos-green tracking-wider">COMPLETE</span>
            </div>
            <h1 className="font-display text-4xl text-white tracking-wider">INJURY ASSESSMENT</h1>
          </div>

          {/* AI Confidence Banner */}
          <div className="bg-gradient-to-r from-sos-red/15 to-transparent border border-sos-red/20 rounded-xl p-4 mb-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-sos-red/20 border border-sos-red/30 flex items-center justify-center flex-shrink-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-sos-red">
                <path d="M12 2L13.09 8.26L19 7L15.45 12L19 17L13.09 15.74L12 22L10.91 15.74L5 17L8.55 12L5 7L10.91 8.26L12 2Z" fill="currentColor" />
              </svg>
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1 flex-wrap">
                <h2 className="font-display text-2xl tracking-wider text-white">{aiResult.injuryType}</h2>
                <StatusBadge status="critical" />
              </div>
              <p className="data-label">AI CONFIDENCE: <span className="text-sos-accent">{aiResult.confidence}</span></p>
            </div>
          </div>

          {/* First Aid Steps */}
          <Card glow glowColor="red" className="mb-5">
            <Card.Header>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-sos-red animate-pulse" />
                <Card.Title className="font-display text-lg tracking-widest">IMMEDIATE FIRST AID</Card.Title>
              </div>
            </Card.Header>
            <Card.Body>
              <ol className="space-y-3">
                {aiResult.firstAidSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 group">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sos-red/20 border border-sos-red/30 flex items-center justify-center font-mono text-[10px] text-sos-red font-bold mt-0.5">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <p className="text-sos-text text-sm leading-relaxed">{step}</p>
                  </li>
                ))}
              </ol>
            </Card.Body>
          </Card>

          {/* Suggested Hospital */}
          <Card className="mb-6">
            <Card.Header>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sos-accent" />
                  <Card.Title className="font-display text-lg tracking-widest">SUGGESTED HOSPITAL</Card.Title>
                </div>
                <StatusBadge status="active" customLabel="TRAUMA CENTER" />
              </div>
            </Card.Header>
            <Card.Body>
              <div className="space-y-4">
                <div>
                  <h3 className="text-white font-bold text-base">{aiResult.suggestedHospital.name}</h3>
                  <p className="text-sos-muted text-sm mt-0.5">{aiResult.suggestedHospital.address}</p>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-sos-surface rounded-lg p-3 text-center">
                    <p className="data-label mb-1">DISTANCE</p>
                    <p className="font-mono font-bold text-sos-accent">{aiResult.suggestedHospital.distance}</p>
                  </div>
                  <div className="bg-sos-surface rounded-lg p-3 text-center">
                    <p className="data-label mb-1">EST. ETA</p>
                    <p className="font-mono font-bold text-sos-green">{aiResult.suggestedHospital.eta}</p>
                  </div>
                  <div className="bg-sos-surface rounded-lg p-3 text-center">
                    <p className="data-label mb-1">CONTACT</p>
                    <p className="font-mono font-bold text-sos-text text-xs">{aiResult.suggestedHospital.phone}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sos-green text-sm">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                  Trauma Center available · ICU beds confirmed
                </div>
              </div>
            </Card.Body>
          </Card>

          {/* Ambulance Dispatched Alert */}
          <div className="bg-sos-green/10 border border-sos-green/20 rounded-xl p-4 mb-6 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sos-green/20 flex items-center justify-center flex-shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-sos-green">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
              </svg>
            </div>
            <div>
              <p className="text-sos-green font-semibold text-sm">Ambulance Dispatched Successfully</p>
              <p className="text-sos-muted text-xs font-mono">AMB-TN-2247 · Driver: Ravi Shankar · ETA 6 min</p>
            </div>
          </div>

          {/* Action Button */}
          <Button
            variant="success"
            size="lg"
            fullWidth
            onClick={() => navigate('/victim/tracking')}
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          >
            TRACK AMBULANCE IN REAL-TIME
          </Button>

        </div>
      </div>
    </div>
  );
}
