import React, { useEffect, useState } from 'react';

const PARTICLES = [
  { id: 1, x: '14%', y: '22%', delay: '0ms', color: '#39A879', size: 14 },
  { id: 2, x: '26%', y: '14%', delay: '80ms', color: '#E9B949', size: 12 },
  { id: 3, x: '42%', y: '18%', delay: '140ms', color: '#39A879', size: 10 },
  { id: 4, x: '58%', y: '12%', delay: '40ms', color: '#E9B949', size: 15 },
  { id: 5, x: '74%', y: '20%', delay: '110ms', color: '#39A879', size: 13 },
  { id: 6, x: '86%', y: '16%', delay: '180ms', color: '#E9B949', size: 11 },
  { id: 7, x: '20%', y: '34%', delay: '160ms', color: '#236B50', size: 10 },
  { id: 8, x: '80%', y: '32%', delay: '90ms', color: '#236B50', size: 12 },
];

/**
 * Subtle 2D star/sparkle burst overlay for correct answers and level completion.
 */
export function EffectsOverlay({ active = false }) {
  const [visible, setVisible] = useState(active);

  useEffect(() => {
    if (!active) {
      setVisible(false);
      return;
    }
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 1400);
    return () => clearTimeout(timer);
  }, [active]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-40 overflow-hidden"
      aria-hidden="true"
    >
      {PARTICLES.map((p) => (
        <svg
          key={p.id}
          viewBox="0 0 24 24"
          width={p.size}
          height={p.size}
          style={{
            left: p.x,
            top: p.y,
            animationDelay: p.delay,
          }}
          className="absolute animate-star-burst"
        >
          <path
            d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
            fill={p.color}
          />
        </svg>
      ))}
    </div>
  );
}
