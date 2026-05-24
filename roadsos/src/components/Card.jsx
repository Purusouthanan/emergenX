// src/components/Card.jsx

export default function Card({
  children,
  className = '',
  glow = false,
  glowColor = 'red',
  onClick,
  padding = true,
}) {
  const glowStyles = {
    red: 'shadow-[0_0_25px_rgba(230,57,70,0.15)] border-sos-red/20',
    green: 'shadow-[0_0_25px_rgba(45,198,83,0.15)] border-sos-green/20',
    blue: 'shadow-[0_0_25px_rgba(56,189,248,0.15)] border-sos-accent/20',
    yellow: 'shadow-[0_0_25px_rgba(255,214,10,0.15)] border-sos-yellow/20',
  };

  return (
    <div
      onClick={onClick}
      className={`
        bg-sos-card border border-sos-border
        rounded-xl
        transition-all duration-200
        ${glow ? glowStyles[glowColor] : 'shadow-xl shadow-black/30'}
        ${onClick ? 'cursor-pointer hover:border-sos-muted/50 hover:translate-y-[-1px]' : ''}
        ${padding ? 'p-5' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// ─── Sub-components ───────────────────────────────────────────────
Card.Header = function CardHeader({ children, className = '' }) {
  return (
    <div className={`mb-4 pb-3 border-b border-sos-border ${className}`}>
      {children}
    </div>
  );
};

Card.Title = function CardTitle({ children, className = '' }) {
  return (
    <h3 className={`font-display tracking-wide text-xl text-sos-text ${className}`}>
      {children}
    </h3>
  );
};

Card.Body = function CardBody({ children, className = '' }) {
  return <div className={`${className}`}>{children}</div>;
};

Card.Footer = function CardFooter({ children, className = '' }) {
  return (
    <div className={`mt-4 pt-3 border-t border-sos-border ${className}`}>
      {children}
    </div>
  );
};
