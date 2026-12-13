import { useState } from 'react';

export default function Logo({ className = '', height = 40, wide = true }) {
  const [hovered, setHovered] = useState(false);
  const imgStyle = {
    transition: 'transform 0.3s ease, filter 0.3s ease',
    transform: hovered ? 'scale(1.05)' : 'scale(1)',
    filter: hovered ? 'drop-shadow(0 8px 24px rgba(197, 160, 89, 0.45))' : 'none',
  };

  return (
    <div
      className={`flex items-center gap-2.5 cursor-pointer ${className}`}
      aria-label="Sukshm Technologies home"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="link"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') window.location.href = '#top';
      }}
    >
      <img
        src="/logo.png"
        alt="Sukshm Technologies logo"
        width={height * 2.4}
        height={height}
        style={imgStyle}
        draggable={false}
      />
      {wide && (
        <span className="font-bold text-2xl tracking-tight text-ink lg:text-3xl">
          SUKSHM <span className="text-brand-600">TECHNOLOGY</span>
        </span>
      )}
    </div>
  );
}
