// Color del avatar: el mismo nombre produce siempre el mismo tono.
export const TONES = 5;

// Convierte un texto en un número estable (algoritmo FNV-1a).
export function hashText(text = '') {
  let hash = 2166136261;
  for (const char of text) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export const toneFor = (name) => hashText(name) % TONES;
