import React from 'react';

const RAW_ICONS = import.meta.glob('../../assets/game/medical/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const ICON_MAP = Object.fromEntries(
  Object.entries(RAW_ICONS).map(([path, svg]) => {
    const fileName = path.split('/').pop()?.replace('.svg', '') || '';
    const responsiveSvg = svg.replace(
      /width="48"\s+height="48"/,
      'width="100%" height="100%"'
    );
    return [fileName, responsiveSvg];
  })
);

/**
 * Renders a CC0 Health Icon SVG from assets/game/medical/ with currentColor support.
 */
export function MedicalIcon({ name, className = 'w-6 h-6', ...props }) {
  const markup = ICON_MAP[name];
  if (!markup) return null;

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: markup }}
      {...props}
    />
  );
}
