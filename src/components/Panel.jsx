import { panelFor } from '../utils/panel';

// Dibuja la "tabla pintada" de un contacto en SVG. Solo recibe el nombre.
export function Panel({ name }) {
  const { background, shape, detail, pattern } = panelFor(name);

  return (
    <svg className="panel" viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="240" height="96" fill={background} />
      {pattern === 'sol' && (
        <>
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} d="M190 96 L40 -90 L85 -108 Z" fill={shape} transform={`rotate(${i * 26 - 20} 190 96)`} />
          ))}
          <circle cx="190" cy="96" r="38" fill={detail} />
          <circle cx="190" cy="96" r="20" fill={shape} />
        </>
      )}
      {pattern === 'rombos' &&
        [96, 152, 208].map((x) => (
          <g key={x}>
            <path d={`M${x} 6 L${x + 28} 48 L${x} 90 L${x - 28} 48 Z`} fill={shape} />
            <path d={`M${x} 26 L${x + 14} 48 L${x} 70 L${x - 14} 48 Z`} fill={detail} />
          </g>
        ))}
      {pattern === 'arcos' &&
        [110, 190].map((x) => (
          <g key={x}>
            <circle cx={x} cy="96" r="62" fill={shape} />
            <circle cx={x} cy="96" r="42" fill={detail} />
            <circle cx={x} cy="96" r="22" fill={background} />
          </g>
        ))}
      {pattern === 'picos' && (
        <>
          <path d="M60 96 L105 18 L150 96 L195 18 L240 96 Z" fill={shape} />
          <path d="M84 96 L105 58 L127 96 Z M174 96 L195 58 L217 96 Z" fill={detail} />
          <circle cx="150" cy="24" r="14" fill={detail} />
        </>
      )}
    </svg>
  );
}
