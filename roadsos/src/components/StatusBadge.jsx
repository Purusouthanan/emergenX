// src/components/StatusBadge.jsx

const statusConfig = {
  emergency: {
    label: 'EMERGENCY',
    classes: 'bg-sos-red/20 text-sos-red border-sos-red/40',
    dot: 'bg-sos-red animate-pulse',
  },
  critical: {
    label: 'CRITICAL',
    classes: 'bg-sos-red/15 text-sos-red border-sos-red/30',
    dot: 'bg-sos-red animate-pulse',
  },
  high: {
    label: 'HIGH',
    classes: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
    dot: 'bg-orange-400 animate-pulse',
  },
  medium: {
    label: 'MEDIUM',
    classes: 'bg-sos-yellow/15 text-sos-yellow border-sos-yellow/30',
    dot: 'bg-sos-yellow',
  },
  incoming: {
    label: 'INCOMING',
    classes: 'bg-sos-accent/15 text-sos-accent border-sos-accent/30',
    dot: 'bg-sos-accent animate-pulse',
  },
  active: {
    label: 'ACTIVE',
    classes: 'bg-sos-green/15 text-sos-green border-sos-green/30',
    dot: 'bg-sos-green animate-pulse',
  },
  completed: {
    label: 'COMPLETED',
    classes: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
    dot: 'bg-gray-400',
  },
  'en route': {
    label: 'EN ROUTE',
    classes: 'bg-sos-yellow/15 text-sos-yellow border-sos-yellow/30',
    dot: 'bg-sos-yellow animate-pulse',
  },
  arrived: {
    label: 'ARRIVED',
    classes: 'bg-sos-green/15 text-sos-green border-sos-green/30',
    dot: 'bg-sos-green',
  },
};

export default function StatusBadge({ status, customLabel, size = 'sm' }) {
  const key = (status || '').toLowerCase();
  const config = statusConfig[key] || {
    label: (status || 'UNKNOWN').toUpperCase(),
    classes: 'bg-gray-500/15 text-gray-400 border-gray-500/30',
    dot: 'bg-gray-400',
  };

  const textSize = size === 'lg' ? 'text-xs px-3 py-1.5' : 'text-[10px] px-2.5 py-1';

  return (
    <span
      className={`
        inline-flex items-center gap-1.5
        font-mono font-bold tracking-widest
        border rounded-full
        ${config.classes}
        ${textSize}
      `}
    >
      <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${config.dot}`} />
      {customLabel || config.label}
    </span>
  );
}
