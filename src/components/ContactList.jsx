import { groupByLetter } from '../utils/contacts';
import { ContactCard } from './ContactCard';

// Renderizado cíclico: una sección por letra y una tarjeta por contacto.
export function ContactList({ contacts, view, highlightId, ...handlers }) {
  return groupByLetter(contacts).map(({ letter, items }) => (
    <section key={letter} className="letter" aria-labelledby={`letra-${letter}`}>
      <h2 id={`letra-${letter}`} className="letter__title">
        {letter}
      </h2>
      <ul className={view === 'lista' ? 'rows' : 'grid'}>
        {items.map((contact) => (
          <ContactCard key={contact.id} contact={contact} highlighted={contact.id === highlightId} {...handlers} />
        ))}
      </ul>
    </section>
  ));
}
