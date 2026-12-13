import { toneFor } from '../utils/avatar';
import { initials } from '../utils/contacts';

// Círculo con las iniciales. Solo recibe el nombre y el tamaño.
export function Avatar({ name, large = false }) {
  return (
    <span className={`avatar avatar--${toneFor(name)} ${large ? 'avatar--large' : ''}`} aria-hidden="true">
      {initials(name)}
    </span>
  );
}
