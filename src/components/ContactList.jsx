import { groupByLetter } from '../utils/contacts';
import { ContactCard } from './ContactCard';

// Renderizado cíclico. Tarjetas: una sola cuadrícula. Lista: una sección por letra.
export function ContactList({ contacts, view, highlightId, ...handlers }) {
  const card = (contact) => (
    <ContactCard key={contact.id} contact={contact} highlighted={contact.id === highlightId} {...handlers} />
  );

  if (view === 'tarjetas') {
    return <ul className="grid">{contacts.map(card)}</ul>;
  }

  return groupByLetter(contacts).map(({ letter, items }) => (
    <section key={letter} className="letter" aria-labelledby={`letra-${letter}`}>
      <h2 id={`letra-${letter}`} className="letter__title">
        {letter}
      </h2>
      <ul className="rows">{items.map(card)}</ul>
    </section>
  ));
}
