// Las tres pantallas sin datos: cargando, error y vacío.
import { Bus } from './Bus';

export function LoadingState() {
  return (
    <div role="status" className="loading">
      <div className="loading__road">
        <Bus mood="driving" />
      </div>
      <p>Cargando tus contactos…</p>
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

export function Message({ title, text, mood, role, children }) {
  return (
    <div className="message" role={role}>
      <Bus mood={mood} />
      <h2>{title}</h2>
      <p>{text}</p>
      <div className="message__actions">{children}</div>
    </div>
  );
}
