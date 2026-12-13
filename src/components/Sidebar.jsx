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
        <BookUser size={22} aria-hidden="true" />
        Parche
      </p>

      <button className="btn btn--primary sidebar__new" onClick={onCreate} disabled={disabled}>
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
