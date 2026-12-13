// Hook que conecta el servicio asíncrono con el estado de React.
import { useCallback, useEffect, useReducer, useState } from 'react';
import { contactService } from '../services';
import { withTransition } from '../utils/transition';

// status: 'loading' | 'error' | 'ready'
const initialState = { status: 'loading', contacts: [], error: '' };

function reducer(state, action) {
  switch (action.type) {
    case 'loading':
      return { ...initialState };
    case 'loaded':
      return { status: 'ready', contacts: action.contacts, error: '' };
    case 'failed':
      return { status: 'error', contacts: [], error: action.error };
    case 'saved': // sirve para crear, editar y restaurar
      return {
        ...state,
        contacts: state.contacts.some((c) => c.id === action.contact.id)
          ? state.contacts.map((c) => (c.id === action.contact.id ? action.contact : c))
          : [...state.contacts, action.contact],
      };
    case 'removed':
      return { ...state, contacts: state.contacts.filter((c) => c.id !== action.id) };
    default:
      return state;
  }
}

export function useContacts() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [attempt, setAttempt] = useState(0); // cambiarlo vuelve a ejecutar la carga

  // Ciclo de vida: carga al montar y cada vez que cambia `attempt`.
  useEffect(() => {
    const controller = new AbortController();

    contactService
      .list({ signal: controller.signal })
      .then((contacts) => dispatch({ type: 'loaded', contacts }))
      .catch((error) => {
        if (error.name !== 'AbortError') dispatch({ type: 'failed', error: error.message });
      });

    // Limpieza: si el componente se desmonta o se recarga, se cancela la petición anterior.
    return () => controller.abort();
  }, [attempt]);

  const reload = useCallback(() => {
    dispatch({ type: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  // Crear, editar y borrar: primero responde el "servidor", luego cambia la pantalla.
  const save = useCallback(async (data, id) => {
    const contact = id ? await contactService.update(id, data) : await contactService.create(data);
    withTransition(() => dispatch({ type: 'saved', contact }));
    return contact;
  }, []);

  const remove = useCallback(async (id) => {
    await contactService.remove(id);
    withTransition(() => dispatch({ type: 'removed', id }));
  }, []);

  const restore = useCallback(async (contact) => {
    await contactService.restore(contact);
    withTransition(() => dispatch({ type: 'saved', contact }));
  }, []);

  // Favorito es optimista: la pantalla cambia ya y se revierte si el servidor falla.
  const toggleFavorite = useCallback(async (contact) => {
    const favorite = !contact.favorite;
    dispatch({ type: 'saved', contact: { ...contact, favorite } });
    try {
      await contactService.update(contact.id, { favorite });
    } catch (error) {
      dispatch({ type: 'saved', contact });
      throw error;
    }
  }, []);

  return { ...state, reload, save, remove, restore, toggleFavorite };
}
