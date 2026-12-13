import { BookUser, Briefcase, GraduationCap, Heart, Plus, Star, Users } from 'lucide-react';

const ICONS = {
  Todos: BookUser,
  Favoritos: Star,
  Familia: Heart,
  Amigos: Users,
  Estudio: GraduationCap,
  Trabajo: Briefcase,
};

// Navegación por grupos. Recibe los conteos ya calculados: no guarda estado propio.
export function Sidebar({ counts, active, onSelect, onCreate, disabled, children }) {
  return (
    <aside className="sidebar">
      <p className="brand">
        <svg viewBox="0 0 32 32" aria-hidden="true">
          <path d="M16 1 31 16 16 31 1 16Z" fill="#ffc31f" />
          <circle cx="16" cy="16" r="7" fill="#e83f2a" />
        </svg>
        Parche
      </p>

      <button className="btn btn--sun sidebar__new" onClick={onCreate} disabled={disabled}>
        <Plus size={20} /> <span>Nuevo contacto</span>
      </button>

      <nav aria-label="Grupos">
        <ul>
          {Object.entries(ICONS).map(([group, Icon]) => (
            <li key={group}>
              <button onClick={() => onSelect(group)} aria-current={active === group ? 'true' : undefined}>
                <Icon size={18} />
                {group}
                <span className="count">{disabled ? '–' : counts[group]}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {children}
    </aside>
  );
}
