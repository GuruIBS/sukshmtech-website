import { useState } from 'react';

export default function Logo({ className = '', height = 40 }) {
  const [hovered, setHovered] = useState(false);
  const imgStyle = {
    transition: 'transform 0.3s ease, filter 0.3s ease',
    transform: hovered ? 'scale(1.05)' : 'scale(1)',
    filter: hovered ? 'drop-shadow(0 8px 24px rgba(197, 160, 89, 0.45))' : 'none',
  };

  return (
    <div
      className={`flex items-center gap-2.5 cursor-pointer ${className}`}
      aria-label="Sukshmsoft Technologies home"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src="/sukshm_logo_circle.png"
        alt="Sukshmsoft Technologies logo"
        width={height}
        height={height}
        style={imgStyle}
        draggable={false}
      />
    </div>
  );
}
