import { useCallback, useEffect, useRef, useState } from 'react';
import { ConfirmDelete } from '../components/ConfirmDelete';
import { ContactDetail } from '../components/ContactDetail';
import { ContactForm } from '../components/ContactForm';
import { ContactList } from '../components/ContactList';
import { Sidebar } from '../components/Sidebar';
import { Simulator } from '../components/Simulator';
import { LoadingState, Message } from '../components/StateViews';
import { Toast } from '../components/Toast';
import { Toolbar } from '../components/Toolbar';
import { useContacts } from '../hooks/useContacts';
import { contactService } from '../services';
import { filterContacts, sortContacts } from '../utils/contacts';
import { GROUPS } from '../utils/validation';

export function ContactsPage() {
  const { status, contacts, error, reload, save, remove, restore, toggleFavorite } = useContacts();

  // Estado de la interfaz
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState('Todos');
  const [sort, setSort] = useState('az');
  const [view, setView] = useState('tarjetas');
  const [dialog, setDialog] = useState(null); // { type: 'form' | 'detail' | 'delete', ... }
  const [toast, setToast] = useState(null);
  const [highlightId, setHighlightId] = useState(null);
  const [simulation, setSimulation] = useState(() => contactService.getSimulation());
  const searchRef = useRef(null);

  // Datos derivados: se recalculan en cada render, no se duplican en el estado.
  const visible = sortContacts(filterContacts(contacts, { query, group }), sort);
  const counts = {
    Todos: contacts.length,
    Favoritos: contacts.filter((c) => c.favorite).length,
    ...Object.fromEntries(GROUPS.map((g) => [g, contacts.filter((c) => c.group === g).length])),
  };
  const ready = status === 'ready';

  const closeDialog = useCallback(() => setDialog(null), []);
  const closeToast = useCallback(() => setToast(null), []);
  const fail = useCallback((err) => setToast({ kind: 'error', text: err.message }), []);

  // Atajos de teclado: "/" busca y "n" crea un contacto.
  useEffect(() => {
    const onKey = (event) => {
      if (dialog || !ready || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.target.closest?.('input, textarea, select')) return;
      if (event.key === '/') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'n') {
        event.preventDefault();
        setDialog({ type: 'form' });
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [dialog, ready]);

  const handleSave = async (data, id) => {
    const contact = await save(data, id);
    setDialog(null);
    setHighlightId(contact.id);
    setQuery('');
    setGroup('Todos');
    setToast({ text: id ? `Cambios de ${contact.name} guardados.` : `${contact.name} ya está en tu agenda.` });
    setTimeout(() => document.querySelector('.card--new')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 350);
  };

  const handleDelete = async (contact) => {
    await remove(contact.id);
    setDialog(null);
    setToast({
      text: `Eliminaste a ${contact.name}.`,
      action: { label: 'Deshacer', run: () => restore(contact).catch(fail) },
    });
  };

  const changeSimulation = (changes) => {
    contactService.configure(changes);
    setSimulation(contactService.getSimulation());
    if (changes.mode) reload();
  };

  const resetData = () => {
    contactService.reset();
    changeSimulation({ mode: 'normal', failWrites: false });
  };

  const handlers = {
    onOpen: (id) => setDialog({ type: 'detail', id }),
    onEdit: (contact) => setDialog({ type: 'form', contact }),
    onDelete: (contact) => setDialog({ type: 'delete', contact }),
    onFavorite: (contact) => toggleFavorite(contact).catch(fail),
  };
  const opened = dialog?.type === 'detail' && contacts.find((c) => c.id === dialog.id);

  return (
    <div className="app">
      <Sidebar counts={counts} active={group} onSelect={setGroup} onCreate={() => setDialog({ type: 'form' })} disabled={!ready}>
        <Simulator simulation={simulation} onChange={changeSimulation} onReset={resetData} />
      </Sidebar>

      <main>
        <header className="hero">
          <h1>{group === 'Todos' ? 'Tu gente' : group}</h1>
          <p aria-live="polite">{ready ? `${visible.length} de ${contacts.length} contactos` : 'Agenda de contactos'}</p>
        </header>

        {status === 'loading' && <LoadingState />}

        {status === 'error' && (
          <Message role="alert" mood="broken" title="La chiva se varó" text={error}>
            <button className="btn btn--primary" onClick={reload}>
              Reintentar
            </button>
            {simulation.mode === 'error' && (
              <button className="btn btn--ghost" onClick={() => changeSimulation({ mode: 'normal' })}>
                Quitar error simulado
              </button>
            )}
          </Message>
        )}

        {ready && contacts.length === 0 && (
          <Message mood="empty" title="Aquí no va nadie todavía" text="Agrega tu primer contacto para empezar la agenda.">
            <button className="btn btn--primary" onClick={() => setDialog({ type: 'form' })}>
              Crear contacto
            </button>
            <button className="btn btn--ghost" onClick={resetData}>
              Cargar datos de ejemplo
            </button>
          </Message>
        )}

        {ready && contacts.length > 0 && (
          <>
            <Toolbar query={query} onQuery={setQuery} sort={sort} onSort={setSort} view={view} onView={setView} searchRef={searchRef} />
            {visible.length === 0 ? (
              <Message
                mood="empty"
                title="Nadie con esa búsqueda"
                text={query ? `No encontramos “${query}” en ${group}.` : `Todavía no hay contactos en ${group}.`}
              >
                <button
                  className="btn btn--primary"
                  onClick={() => {
                    setQuery('');
                    setGroup('Todos');
                  }}
                >
                  Limpiar filtros
                </button>
              </Message>
            ) : (
              <ContactList contacts={visible} view={view} highlightId={highlightId} {...handlers} />
            )}
          </>
        )}
      </main>

      {dialog?.type === 'form' && (
        <ContactForm contact={dialog.contact} contacts={contacts} onSave={handleSave} onClose={closeDialog} />
      )}
      {opened && <ContactDetail contact={opened} onClose={closeDialog} onEdit={handlers.onEdit} onDelete={handlers.onDelete} />}
      {dialog?.type === 'delete' && <ConfirmDelete contact={dialog.contact} onConfirm={handleDelete} onClose={closeDialog} />}

      <div className="toasts" role="status">
        {toast && <Toast toast={toast} onClose={closeToast} />}
      </div>
    </div>
  );
}
