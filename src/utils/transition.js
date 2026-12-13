// Anima el reacomodo de las tarjetas con la View Transitions API (si existe).
import { flushSync } from 'react-dom';

export function withTransition(update) {
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || calm) {
    update();
    return;
  }
  document.startViewTransition(() => flushSync(update));
}
