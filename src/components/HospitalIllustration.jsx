import React from 'react';

/**
 * 2D Illustrated Hospital Exterior (Halaman Depan Rumah Sakit Sejahtera)
 * Palette: #39A879, #236B50, #F6F3EA, #E8ECE9, #263E4A, #FFFFFF, #E9B949
 */
export function HospitalExteriorScene({ className = 'w-full h-full' }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Sky & Soft Daylight */}
      <rect width="600" height="420" rx="24" fill="#F6F3EA" />
      <path d="M0 0 H600 V290 H0 Z" fill="#E8F3EE" />

      {/* Soft Clouds */}
      <g opacity="0.85">
        <ellipse cx="115" cy="72" rx="44" ry="16" fill="#FFFFFF" />
        <ellipse cx="145" cy="64" rx="28" ry="14" fill="#FFFFFF" />
        <ellipse cx="475" cy="58" rx="48" ry="15" fill="#FFFFFF" />
        <ellipse cx="505" cy="50" rx="26" ry="12" fill="#FFFFFF" />
      </g>

      {/* Distant Trees / Park */}
      <circle cx="58" cy="272" r="36" fill="#39A879" opacity="0.28" />
      <circle cx="542" cy="268" r="42" fill="#39A879" opacity="0.28" />

      {/* Left Hospital Wing */}
      <rect x="44" y="168" width="128" height="142" rx="6" fill="#FFFFFF" stroke="#263E4A" strokeWidth="2.5" />
      <rect x="44" y="168" width="128" height="16" rx="4" fill="#E8ECE9" stroke="#263E4A" strokeWidth="2" />
      {[64, 100, 136].map((x) => (
        <React.Fragment key={x}>
          <rect x={x} y="198" width="20" height="26" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
          <rect x={x} y="238" width="20" height="26" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
        </React.Fragment>
      ))}

      {/* Right Hospital Wing */}
      <rect x="428" y="168" width="128" height="142" rx="6" fill="#FFFFFF" stroke="#263E4A" strokeWidth="2.5" />
      <rect x="428" y="168" width="128" height="16" rx="4" fill="#E8ECE9" stroke="#263E4A" strokeWidth="2" />
      {[448, 484, 520].map((x) => (
        <React.Fragment key={x}>
          <rect x={x} y="198" width="20" height="26" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
          <rect x={x} y="238" width="20" height="26" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
        </React.Fragment>
      ))}

      {/* Main Central Building */}
      <rect x="164" y="96" width="272" height="214" rx="8" fill="#FFFFFF" stroke="#263E4A" strokeWidth="2.5" />
      <rect x="164" y="96" width="272" height="32" rx="6" fill="#236B50" stroke="#263E4A" strokeWidth="2.5" />

      {/* Hospital Signboard */}
      <rect x="224" y="103" width="152" height="18" rx="4" fill="#FFFFFF" />
      <text
        x="300"
        y="115"
        textAnchor="middle"
        fill="#236B50"
        fontSize="9.5"
        fontWeight="700"
        fontFamily="Outfit, sans-serif"
      >
        RUMAH SAKIT SEJAHTERA
      </text>

      {/* Medical Cross Emblem */}
      <circle cx="300" cy="76" r="24" fill="#FFFFFF" stroke="#263E4A" strokeWidth="2.5" />
      <rect x="295" y="62" width="10" height="28" rx="2" fill="#39A879" />
      <rect x="286" y="71" width="28" height="10" rx="2" fill="#39A879" />

      {/* Central Building Windows */}
      {[188, 232, 276, 320, 364, 396].map((x, idx) =>
        idx !== 2 && idx !== 3 ? (
          <React.Fragment key={x}>
            <rect x={x} y="146" width="24" height="30" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
            <rect x={x} y="190" width="24" height="30" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
          </React.Fragment>
        ) : (
          <rect key={x} x={x} y="146" width="24" height="30" rx="3" fill="#D9ECE8" stroke="#263E4A" strokeWidth="1.8" />
        )
      )}

      {/* Entrance Canopy & Glass Doors */}
      <path d="M242 238 H358 L368 250 H232 Z" fill="#39A879" stroke="#263E4A" strokeWidth="2.2" />
      <rect x="248" y="250" width="104" height="60" fill="#263E4A" />
      <rect x="254" y="254" width="44" height="56" fill="#CDE5DC" />
      <rect x="302" y="254" width="44" height="56" fill="#CDE5DC" />
      <line x1="276" y1="254" x2="276" y2="310" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />
      <line x1="324" y1="254" x2="324" y2="310" stroke="#FFFFFF" strokeWidth="1.5" opacity="0.6" />

      {/* Hospital Lawn, Pathway & Trees */}
      <rect y="310" width="600" height="110" fill="#E8ECE9" />
      <rect y="310" width="600" height="12" fill="#39A879" opacity="0.35" />
      <path d="M254 310 H346 L378 420 H222 Z" fill="#F6F3EA" stroke="#CBD5D0" strokeWidth="2" />

      {/* Foreground Trees & Bushes */}
      <rect x="78" y="268" width="10" height="44" rx="3" fill="#6D584B" />
      <circle cx="83" cy="248" r="28" fill="#39A879" stroke="#236B50" strokeWidth="2" />
      <circle cx="65" cy="260" r="18" fill="#4BB88A" />

      <rect x="512" y="268" width="10" height="44" rx="3" fill="#6D584B" />
      <circle cx="517" cy="248" r="28" fill="#39A879" stroke="#236B50" strokeWidth="2" />
      <circle cx="536" cy="260" r="18" fill="#4BB88A" />

      {/* Garden Hedges */}
      <ellipse cx="182" cy="312" rx="34" ry="12" fill="#236B50" />
      <ellipse cx="418" cy="312" rx="34" ry="12" fill="#236B50" />
    </svg>
  );
}
