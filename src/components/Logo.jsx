import { useState } from 'react';

export default function Logo({ className = '', height = 40, wide = true, textVariant = 'dark' }) {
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
        src="/logo.png"
        alt="Sukshmsoft Technologies logo"
        width={height * 2.4}
        height={height}
        style={imgStyle}
        draggable={false}
      />
      {wide && (
        <span className={`flex flex-col text-lg font-bold leading-[0.95] tracking-tight sm:text-xl ${textVariant === 'light' ? 'text-white' : 'text-ink'}`}>
          <span>SUKSHMSOFT</span>
          <span className={`mt-1 ${textVariant === 'light' ? 'text-violet-200' : 'text-violet-700'}`}>TECHNOLOGIES</span>
        </span>
      )}
    </div>
  );
}
