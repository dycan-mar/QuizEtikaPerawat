import React from 'react';
import manMascot from '../../assets/img/man.png';
import girlMascot from '../../assets/img/girl.png';

/**
 * Displays the official hospital nurse mascot illustrations from /assets/img/.
 * Preserves full proportions with object-contain and transparent background.
 */
export function NurseMascot({
  variant = 'man',
  className = 'h-64 w-auto',
  alt,
}) {
  const src = variant === 'girl' ? girlMascot : manMascot;
  const label =
    alt ||
    (variant === 'girl'
      ? 'Ilustrasi Perawat Nadia'
      : 'Ilustrasi Perawat Raka');

  return (
    <img
      src={src}
      alt={label}
      className={`object-contain object-bottom select-none pointer-events-none ${className}`}
      draggable={false}
    />
  );
}
