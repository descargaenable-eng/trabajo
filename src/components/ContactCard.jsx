import { Mail, MessageCircle, Pencil, Phone, Star, Trash2 } from 'lucide-react';
import { initials, whatsappUrl } from '../utils/contacts';
import { onlyDigits } from '../utils/validation';
import { Panel } from './Panel';

export function ContactCard({ contact, highlighted, onOpen, onEdit, onDelete, onFavorite }) {
  const { id, name, phone, email, group, role, favorite } = contact;

  return (
    <li className={`card ${highlighted ? 'card--new' : ''}`} style={{ viewTransitionName: `c-${id}` }}>
      <div className="card__art">
        <Panel name={name} />
      </div>
      <span className="card__initials" aria-hidden="true">
        {initials(name)}
      </span>
      <button
        className={`icon-btn card__star ${favorite ? 'is-on' : ''}`}
        onClick={() => onFavorite(contact)}
        aria-pressed={favorite}
        aria-label={`Favorito: ${name}`}
      >
        <Star size={18} fill={favorite ? 'currentColor' : 'none'} />
      </button>

      <div className="card__body">
        <h3>
          <button className="card__open" onClick={() => onOpen(id)}>
            {name}
          </button>
        </h3>
        <p className="card__role">{role || 'Sin descripción'}</p>
        <p className="card__meta">
          <span className={`tag tag--${group}`}>{group}</span>
          <span className="card__phone">{phone}</span>
        </p>
      </div>

      <div className="card__actions">
        <a className="icon-btn" href={`tel:${onlyDigits(phone)}`} aria-label={`Llamar a ${name}`}>
          <Phone size={17} />
        </a>
        <a className="icon-btn" href={whatsappUrl(phone)} target="_blank" rel="noreferrer" aria-label={`WhatsApp de ${name}`}>
          <MessageCircle size={17} />
        </a>
        {email && (
          <a className="icon-btn" href={`mailto:${email}`} aria-label={`Correo a ${name}`}>
            <Mail size={17} />
          </a>
        )}
        <button className="icon-btn card__edit" onClick={() => onEdit(contact)} aria-label={`Editar ${name}`}>
          <Pencil size={17} />
        </button>
        <button className="icon-btn icon-btn--danger" onClick={() => onDelete(contact)} aria-label={`Eliminar ${name}`}>
          <Trash2 size={17} />
        </button>
      </div>
    </li>
  );
}
