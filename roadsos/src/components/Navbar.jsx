// src/components/Navbar.jsx
import { useNavigate, useLocation } from 'react-router-dom';

const roleMap = {
  '/victim': { label: 'VICTIM PORTAL', color: 'text-sos-red', bg: 'bg-sos-red/10 border-sos-red/20' },
  '/ambulance': { label: 'AMBULANCE DISPATCH', color: 'text-sos-yellow', bg: 'bg-sos-yellow/10 border-sos-yellow/20' },
  '/hospital': { label: 'HOSPITAL COMMAND', color: 'text-sos-accent', bg: 'bg-sos-accent/10 border-sos-accent/20' },
};

export default function Navbar({ role }) {
  const navigate = useNavigate();
  const location = useLocation();

  const getRoleInfo = () => {
    for (const key of Object.keys(roleMap)) {
      if (location.pathname.startsWith(key)) return roleMap[key];
    }
    return null;
  };

  const roleInfo = getRoleInfo();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-sos-bg/90 backdrop-blur-md border-b border-sos-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 group"
          >
            {/* Emergency icon */}
            <div className="relative">
              <div className="w-8 h-8 rounded-lg bg-sos-red flex items-center justify-center shadow-lg shadow-sos-red/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-white">
                  <path
                    d="M12 2L13.09 8.26L19 7L15.45 12L19 17L13.09 15.74L12 22L10.91 15.74L5 17L8.55 12L5 7L10.91 8.26L12 2Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-sos-green animate-ping-slow" />
            </div>

            <div className="leading-none">
              <span className="font-display text-xl tracking-widest text-white group-hover:text-sos-red transition-colors">
                ROAD
              </span>
              <span className="font-display text-xl tracking-widest text-sos-red">SOS</span>
              <span className="font-mono text-xs text-sos-muted ml-1 hidden sm:inline">AI</span>
            </div>
          </button>

          {/* Center: Role Badge */}
          {roleInfo && (
            <div className={`hidden sm:flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-mono font-bold tracking-widest ${roleInfo.bg} ${roleInfo.color}`}>
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
              {roleInfo.label}
            </div>
          )}

          {/* Right: System status + logout */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 text-sos-muted">
              <span className="w-1.5 h-1.5 rounded-full bg-sos-green animate-pulse" />
              <span className="font-mono text-[10px] tracking-widest">SYSTEM ONLINE</span>
            </div>
            <button
              onClick={() => navigate('/')}
              className="text-sos-muted hover:text-sos-red transition-colors font-mono text-xs tracking-wider px-3 py-1.5 border border-sos-border hover:border-sos-red/30 rounded-lg"
            >
              LOGOUT
            </button>
          </div>
        </div>
      </div>

      {/* Progress indicator line */}
      <div className="h-[2px] bg-gradient-to-r from-sos-red via-sos-red/50 to-transparent w-1/3" />
    </nav>
  );
}
