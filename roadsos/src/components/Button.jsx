// src/components/Button.jsx

const variants = {
  primary: `
    bg-sos-red hover:bg-sos-red-dark text-white
    shadow-lg hover:shadow-sos-red/30
    border border-sos-red/50
  `,
  secondary: `
    bg-sos-surface hover:bg-sos-border text-sos-text
    border border-sos-border hover:border-sos-muted
  `,
  success: `
    bg-sos-green/20 hover:bg-sos-green/30 text-sos-green
    border border-sos-green/40 hover:border-sos-green/70
    shadow-lg hover:shadow-sos-green/20
  `,
  warning: `
    bg-sos-yellow/20 hover:bg-sos-yellow/30 text-sos-yellow
    border border-sos-yellow/40 hover:border-sos-yellow/70
  `,
  ghost: `
    bg-transparent hover:bg-white/5 text-sos-muted hover:text-sos-text
    border border-transparent hover:border-sos-border
  `,
  accent: `
    bg-sos-accent/20 hover:bg-sos-accent/30 text-sos-accent
    border border-sos-accent/40 hover:border-sos-accent/70
  `,
};

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-base',
  xl: 'px-10 py-5 text-xl',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  icon,
  fullWidth = false,
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2
        font-body font-semibold tracking-wide
        rounded-lg cursor-pointer
        transition-all duration-200 ease-out
        focus:outline-none focus:ring-2 focus:ring-sos-red/50
        active:scale-[0.98]
        disabled:opacity-40 disabled:cursor-not-allowed disabled:pointer-events-none
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </button>
  );
}
