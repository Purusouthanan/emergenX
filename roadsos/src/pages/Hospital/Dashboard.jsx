// src/pages/Hospital/Dashboard.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import Button from '../../components/Button';
import StatusBadge from '../../components/StatusBadge';
import { hospitalCases } from '../../data/mockData';

const severityColors = {
  Critical: 'text-sos-red',
  High: 'text-orange-400',
  Medium: 'text-sos-yellow',
  Low: 'text-sos-green',
};

const bedColors = {
  ICU: 'text-sos-red bg-sos-red/10 border-sos-red/20',
  'Trauma Ward': 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  'Cardiology ICU': 'text-sos-red bg-sos-red/10 border-sos-red/20',
  'Burns Unit': 'text-sos-yellow bg-sos-yellow/10 border-sos-yellow/20',
};

export default function HospitalDashboard() {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const criticalCount = hospitalCases.filter(c => c.severity === 'Critical').length;
  const incomingCount = hospitalCases.filter(c => c.status === 'incoming').length;
  const arrivedCount = hospitalCases.filter(c => c.status === 'active').length;

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14">
        <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">

          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="data-label">HOSPITAL COMMAND CENTER</span>
                <span className="w-1 h-1 rounded-full bg-sos-muted" />
                <span className="font-mono text-[10px] text-sos-accent tracking-wider">● APOLLO GREAMS ROAD</span>
              </div>
              <h1 className="font-display text-4xl text-white tracking-wider">INCOMING CASES</h1>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 text-sos-green font-mono text-[10px] tracking-widest bg-sos-green/10 border border-sos-green/20 px-3 py-2 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
              ER READY
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-7">
            {[
              { label: 'TOTAL INCOMING', value: hospitalCases.length, color: 'text-sos-text', border: 'border-sos-border' },
              { label: 'CRITICAL', value: criticalCount, color: 'text-sos-red', border: 'border-sos-red/20', animate: true },
              { label: 'EN ROUTE', value: incomingCount, color: 'text-sos-accent', border: 'border-sos-accent/20' },
              { label: 'ARRIVED', value: arrivedCount, color: 'text-sos-green', border: 'border-sos-green/20' },
            ].map(({ label, value, color, border, animate }) => (
              <div key={label} className={`bg-sos-card border ${border} rounded-xl p-4 text-center`}>
                <p className={`font-display text-3xl tracking-wider ${color} ${animate ? 'animate-pulse' : ''}`}>{value}</p>
                <p className="data-label mt-1">{label}</p>
              </div>
            ))}
          </div>

          {/* Resource Bar */}
          <div className="bg-sos-card border border-sos-border rounded-xl p-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-mono text-xs tracking-widest text-sos-muted">RESOURCE STATUS</h2>
              <span className="font-mono text-[10px] text-sos-green">UPDATED 09:44 AM</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'ICU BEDS', available: 3, total: 12, color: 'sos-red' },
                { label: 'TRAUMA BEDS', available: 5, total: 20, color: 'orange-400' },
                { label: 'OPERATING ROOMS', available: 2, total: 6, color: 'sos-yellow' },
                { label: 'BLOOD BANK', available: 18, total: 25, color: 'sos-green' },
              ].map(({ label, available, total, color }) => (
                <div key={label}>
                  <div className="flex justify-between mb-1">
                    <span className="data-label text-[9px]">{label}</span>
                    <span className={`font-mono text-[10px] text-${color} font-bold`}>{available}/{total}</span>
                  </div>
                  <div className="h-1.5 bg-sos-border rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-${color} rounded-full transition-all`}
                      style={{ width: `${(available / total) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Case Cards */}
          <div className="space-y-4">
            {hospitalCases.map((c, index) => (
              <div
                key={c.id}
                className="bg-sos-card border border-sos-border rounded-2xl overflow-hidden transition-all duration-200 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Header */}
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    {/* ETA circle */}
                    <div className={`flex-shrink-0 w-16 h-16 rounded-xl flex flex-col items-center justify-center border
                      ${c.status === 'emergency'
                        ? 'bg-sos-red/10 border-sos-red/30'
                        : c.status === 'active'
                        ? 'bg-sos-green/10 border-sos-green/30'
                        : 'bg-sos-accent/10 border-sos-accent/30'
                      }`}
                    >
                      {c.eta === 'Arrived' ? (
                        <>
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-sos-green mb-1">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                          </svg>
                          <span className="font-mono text-[9px] text-sos-green tracking-wider">ARRIVED</span>
                        </>
                      ) : (
                        <>
                          <span className={`font-display text-2xl leading-none ${c.status === 'emergency' ? 'text-sos-red' : 'text-sos-accent'}`}>
                            {c.eta.replace(' min', '')}
                          </span>
                          <span className="font-mono text-[9px] text-sos-muted tracking-wider">MIN ETA</span>
                        </>
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Top row */}
                      <div className="flex items-start justify-between gap-2 mb-2 flex-wrap">
                        <div>
                          <div className="flex items-center gap-2 mb-0.5">
                            <h3 className="text-white font-bold">{c.victimName}</h3>
                            <span className="font-mono text-xs text-sos-muted">· Age {c.victimAge}</span>
                          </div>
                          <p className={`font-semibold text-sm ${severityColors[c.severity] || 'text-sos-text'}`}>
                            {c.injuryType}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <StatusBadge status={c.status} />
                        </div>
                      </div>

                      {/* Metadata */}
                      <div className="flex items-center gap-4 flex-wrap">
                        <div>
                          <span className="data-label">AMB: </span>
                          <span className="font-mono text-xs text-sos-text">{c.ambulanceId}</span>
                        </div>
                        <div>
                          <span className="data-label">DRIVER: </span>
                          <span className="font-mono text-xs text-sos-text">{c.driverName}</span>
                        </div>
                        <div>
                          <span className="data-label">BLOOD: </span>
                          <span className="font-mono text-xs text-sos-accent">{c.bloodType}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Bed requirement & actions */}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-sos-border/50 flex-wrap gap-3">
                    <div className="flex items-center gap-3">
                      <span className={`font-mono text-xs font-bold px-3 py-1 rounded-full border ${bedColors[c.bedRequired] || 'text-sos-muted border-sos-border'}`}>
                        {c.bedRequired}
                      </span>
                      <span className="font-mono text-xs text-sos-muted">AI: {c.aiConfidence}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleExpand(c.id)}
                        className="font-mono text-xs text-sos-muted hover:text-sos-text border border-sos-border hover:border-sos-muted rounded-lg px-3 py-1.5 transition-all"
                      >
                        {expandedId === c.id ? '▲ HIDE' : '▼ DETAILS'}
                      </button>
                      <Button variant="success" size="sm">
                        PREPARE BED
                      </Button>
                      {c.status === 'emergency' && (
                        <Button variant="primary" size="sm">
                          ALERT TEAM
                        </Button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Expanded details */}
                {expandedId === c.id && (
                  <div className="px-5 pb-5 border-t border-sos-border/50 bg-sos-surface/30 animate-fade-in">
                    <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { label: 'CASE ID', value: c.id },
                        { label: 'SEVERITY', value: c.severity, colored: true },
                        { label: 'DISPATCHED FROM', value: c.dispatchedFrom },
                        { label: 'AMBULANCE ID', value: c.ambulanceId },
                        { label: 'DRIVER NAME', value: c.driverName },
                        { label: 'BLOOD TYPE', value: c.bloodType },
                      ].map(({ label, value, colored }) => (
                        <div key={label} className="bg-sos-card rounded-lg p-3 border border-sos-border">
                          <p className="data-label mb-1">{label}</p>
                          <p className={`font-mono text-sm ${colored ? (severityColors[value] || 'text-sos-text') : 'text-sos-text'}`}>
                            {value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
