// La chiva: ilustración SVG propia que acompaña los estados de la interfaz.
export function Bus({ mood = 'ok' }) {
  return (
    <svg className={`bus bus--${mood}`} viewBox="0 0 220 130" aria-hidden="true">
      <g className="bus__body">
        <g className="bus__load">
          <rect x="40" y="8" width="34" height="22" rx="4" fill="#0b7a55" />
          <rect x="80" y="14" width="46" height="16" rx="8" fill="#e83f2a" />
          <rect x="132" y="4" width="28" height="26" rx="4" fill="#35b8f2" />
        </g>
        <rect x="18" y="30" width="180" height="8" rx="3" fill="#10163f" />
        <path d="M22 38h160l18 30v34H22Z" fill="#ffc31f" />
        {[32, 66, 100, 134].map((x) => (
          <rect key={x} x={x} y="46" width="26" height="24" rx="3" fill="#10163f" />
        ))}
        <path d="M168 46h12l12 22h-24Z" fill="#10163f" />
        <rect x="22" y="76" width="178" height="12" fill="#e83f2a" />
        {Array.from({ length: 11 }, (_, i) => (
          <path key={i} d={`M${28 + i * 15} 82l6-6 6 6-6 6Z`} fill={i % 2 ? '#ffffff' : '#1b2fa0'} />
        ))}
        <rect x="22" y="94" width="178" height="8" fill="#1b2fa0" />
      </g>
      {[58, 162].map((cx) => (
        <g key={cx} className={`bus__wheel ${cx === 162 && mood === 'broken' ? 'bus__wheel--flat' : ''}`}>
          <circle cx={cx} cy="104" r="17" fill="#10163f" />
          <circle cx={cx} cy="104" r="7" fill="#ffffff" />
          <path d={`M${cx} 90v28M${cx - 14} 104h28`} stroke="#ffffff" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}
