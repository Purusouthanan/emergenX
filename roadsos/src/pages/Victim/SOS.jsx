// src/pages/Victim/SOS.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import Button from '../../components/Button';
import { victimInfo } from '../../data/mockData';

export default function SOS() {
  const navigate = useNavigate();
  const [sosActivated, setSosActivated] = useState(false);
  const [imageUploaded, setImageUploaded] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);

  const handleSOS = () => {
    if (sosActivated) return;
    setSosActivated(true);
    setAnalyzing(true);
    setTimeout(() => {
      navigate('/victim/result');
    }, 2000);
  };

  const handleImageUpload = () => {
    setImageUploaded(true);
  };

  return (
    <div className="min-h-screen bg-sos-bg grid-bg">
      <Navbar />
      <div className="pt-14 min-h-screen flex flex-col">
        <div className="max-w-2xl mx-auto w-full px-4 py-8 flex flex-col flex-1 animate-fade-in">

          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-1">
              <span className="data-label">VICTIM PORTAL</span>
              <span className="w-1 h-1 rounded-full bg-sos-muted" />
              <span className="data-label text-sos-red">EMERGENCY MODE</span>
            </div>
            <h1 className="font-display text-4xl text-white tracking-wider">EMERGENCY SOS</h1>
          </div>

          {/* Location Card */}
          <div className="bg-sos-card border border-sos-border rounded-xl p-4 mb-6">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-sos-green/10 border border-sos-green/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-sos-green">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="data-label mb-0.5">GPS LOCATION DETECTED</p>
                <p className="text-sos-text text-sm font-medium">{victimInfo.location}</p>
                <p className="font-mono text-xs text-sos-accent mt-1">{victimInfo.coordinates}</p>
              </div>
              <span className="flex items-center gap-1 text-sos-green">
                <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
                <span className="font-mono text-[10px] tracking-wider">LIVE</span>
              </span>
            </div>
          </div>

          {/* Image Upload */}
          <div className="mb-6">
            <button
              onClick={handleImageUpload}
              className={`w-full border-2 border-dashed rounded-xl p-5 text-center transition-all ${
                imageUploaded
                  ? 'border-sos-green/50 bg-sos-green/5'
                  : 'border-sos-border hover:border-sos-muted bg-sos-card/50 hover:bg-sos-card'
              }`}
            >
              {imageUploaded ? (
                <div className="flex items-center justify-center gap-2 text-sos-green">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                  </svg>
                  <span className="font-semibold">Injury image uploaded</span>
                </div>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-sos-surface border border-sos-border flex items-center justify-center mx-auto mb-2">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-sos-muted">
                      <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" fill="currentColor" />
                    </svg>
                  </div>
                  <p className="text-sos-text text-sm font-semibold">Upload Injury Photo</p>
                  <p className="text-sos-muted text-xs mt-1">AI will analyze injury severity • Optional but recommended</p>
                </>
              )}
            </button>
          </div>

          {/* Giant SOS Button */}
          <div className="flex-1 flex flex-col items-center justify-center py-6">
            {analyzing ? (
              <div className="text-center animate-fade-in">
                <div className="w-36 h-36 rounded-full border-4 border-sos-red/30 flex items-center justify-center mx-auto mb-6 relative">
                  <div className="absolute inset-0 rounded-full border-4 border-sos-red border-t-transparent animate-spin" />
                  <div className="w-20 h-20 rounded-full bg-sos-red/20 flex items-center justify-center">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="text-sos-red">
                      <path d="M12 2L13.09 8.26L19 7L15.45 12L19 17L13.09 15.74L12 22L10.91 15.74L5 17L8.55 12L5 7L10.91 8.26L12 2Z" fill="currentColor" />
                    </svg>
                  </div>
                </div>
                <p className="font-display text-2xl tracking-widest text-sos-red mb-2">SOS ACTIVATED</p>
                <p className="font-mono text-xs text-sos-muted tracking-wider animate-pulse">ANALYZING INJURY · ALERTING UNITS...</p>
              </div>
            ) : (
              <>
                <div className="relative mb-6">
                  {/* Ripple rings */}
                  <div className="absolute inset-0 rounded-full bg-sos-red/20 animate-ping-slow scale-110" />
                  <div className="absolute inset-0 rounded-full bg-sos-red/10 animate-ping-slow scale-125" style={{ animationDelay: '0.5s' }} />

                  {/* Main SOS button */}
                  <button
                    onClick={handleSOS}
                    className="relative w-44 h-44 rounded-full bg-gradient-to-br from-sos-red to-sos-red-dark
                               flex flex-col items-center justify-center
                               shadow-[0_0_60px_rgba(230,57,70,0.5)]
                               hover:shadow-[0_0_80px_rgba(230,57,70,0.7)]
                               active:scale-95 transition-all duration-200
                               border-4 border-sos-red/30 cursor-pointer"
                  >
                    <span className="font-display text-5xl text-white tracking-widest leading-none">SOS</span>
                    <span className="font-mono text-[10px] text-white/70 tracking-[0.25em] mt-1">PRESS TO ALERT</span>
                  </button>
                </div>

                <p className="font-mono text-xs text-sos-muted tracking-wider text-center">
                  Press the SOS button to immediately alert<br />nearby ambulances and emergency services
                </p>
              </>
            )}
          </div>

          {/* Bottom status strip */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            {[
              { label: 'NEAREST UNIT', value: '1.4 km', color: 'text-sos-green' },
              { label: 'RESPONSE TIME', value: '~6 min', color: 'text-sos-yellow' },
              { label: 'UNITS ONLINE', value: '7 Active', color: 'text-sos-accent' },
            ].map(({ label, value, color }) => (
              <div key={label} className="bg-sos-card border border-sos-border rounded-lg p-3 text-center">
                <p className="data-label mb-1">{label}</p>
                <p className={`font-mono font-bold text-sm ${color}`}>{value}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
