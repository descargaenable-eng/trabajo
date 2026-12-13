// "Tabla pintada" de cada contacto: el mismo nombre produce siempre el mismo dibujo.

const PALETTES = [
  // [fondo, figura, detalle]
  ['#e83f2a', '#ffc31f', '#1b2fa0'],
  ['#1b2fa0', '#35b8f2', '#ffc31f'],
  ['#ffc31f', '#e83f2a', '#0b7a55'],
  ['#0b7a55', '#ffc31f', '#e83f2a'],
  ['#35b8f2', '#1b2fa0', '#ffffff'],
  ['#d92b72', '#ffc31f', '#1b2fa0'],
];

export const PATTERNS = ['sol', 'rombos', 'arcos', 'picos'];

// Convierte un texto en un número estable (algoritmo FNV-1a).
export function hashText(text = '') {
  let hash = 2166136261;
  for (const char of text) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function panelFor(name) {
  const hash = hashText(name);
  const [background, shape, detail] = PALETTES[hash % PALETTES.length];
  return { background, shape, detail, pattern: PATTERNS[(hash >>> 8) % PATTERNS.length] };
}
