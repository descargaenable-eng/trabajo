// Las pantallas sin datos: cargando, error y vacío.
import { LoaderCircle, SearchX, Users, WifiOff } from 'lucide-react';

const ICONS = { error: WifiOff, empty: Users, search: SearchX };

export function LoadingState() {
  return (
    <div role="status" className="loading">
      <p>
        <LoaderCircle size={18} className="spin" aria-hidden="true" />
        Cargando tus contactos…
      </p>
      <ul className="grid" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="skeleton">
            <span />
            <span />
            <span />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Message({ title, text, kind = 'empty', role, children }) {
  const Icon = ICONS[kind];
  return (
    <div className="message" role={role}>
      <span className={`message__icon message__icon--${kind}`}>
        <Icon size={24} aria-hidden="true" />
      </span>
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="message__actions">{children}</div>
    </div>
  );
}
