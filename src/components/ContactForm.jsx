import { useState } from 'react';
import { X } from 'lucide-react';
import { cleanContact, GROUPS, MAX_NOTES, validateContact } from '../utils/validation';
import { Dialog } from './Dialog';
import { Panel } from './Panel';

const EMPTY = { name: '', phone: '', email: '', group: 'Amigos', role: '', city: '', notes: '', favorite: false };

// Sirve para crear (sin `contact`) y para editar (con `contact`).
export function ContactForm({ contact, contacts, onSave, onClose }) {
  const [values, setValues] = useState({ ...EMPTY, ...contact });
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState('');

  // Los errores se calculan en cada render a partir del estado (no se guardan aparte).
  const errors = validateContact(values, contacts, contact?.id);
  const shown = submitted ? errors : {};

  const change = (event) => {
    const { name, value, type, checked } = event.target;
    setValues((v) => ({ ...v, [name]: type === 'checkbox' ? checked : value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitted(true);
    setServerError('');
    const invalid = Object.keys(errors)[0];
    if (invalid) {
      event.currentTarget.elements[invalid]?.focus?.();
      return;
    }
    setSaving(true);
    try {
      await onSave(cleanContact(values), contact?.id);
    } catch (error) {
      setServerError(error.message);
      setSaving(false);
    }
  };

  const field = (name, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <input
        name={name}
        value={values[name] ?? ''}
        onChange={change}
        aria-invalid={Boolean(shown[name])}
        aria-describedby={shown[name] ? `error-${name}` : undefined}
        {...props}
      />
      {shown[name] && (
        <small id={`error-${name}`} className="field__error">
          {shown[name]}
        </small>
      )}
    </label>
  );

  return (
    <Dialog onClose={onClose} labelledBy="form-title">
      <div className="dialog__art">
        <Panel name={values.name || 'Nuevo'} />
        <button type="button" className="icon-btn dialog__close" onClick={onClose} aria-label="Cerrar">
          <X size={18} />
        </button>
      </div>
      <form className="form" onSubmit={submit} noValidate>
        <h2 id="form-title">{contact ? 'Editar contacto' : 'Nuevo contacto'}</h2>
        {field('name', 'Nombre completo', { 'data-autofocus': true, autoComplete: 'off', maxLength: 60 })}
        <div className="form__two">
          {field('phone', 'Teléfono', { type: 'tel', inputMode: 'tel', maxLength: 20 })}
          {field('email', 'Correo (opcional)', { type: 'email', maxLength: 80 })}
        </div>
        <div className="form__two">
          {field('role', 'Quién es (opcional)', { maxLength: 50 })}
          {field('city', 'Ciudad (opcional)', { maxLength: 40 })}
        </div>
        <fieldset className="choices">
          <legend>Grupo</legend>
          {GROUPS.map((group) => (
            <label key={group}>
              <input type="radio" name="group" value={group} checked={values.group === group} onChange={change} />
              <span className={`tag tag--${group}`}>{group}</span>
            </label>
          ))}
        </fieldset>
        <label className="field">
          <span>
            Notas{' '}
            <em>
              {values.notes.length}/{MAX_NOTES}
            </em>
          </span>
          <textarea name="notes" rows="2" value={values.notes} onChange={change} maxLength={MAX_NOTES} />
        </label>
        <label className="check">
          <input type="checkbox" name="favorite" checked={values.favorite} onChange={change} />
          Marcar como favorito
        </label>

        {serverError && (
          <p className="form__alert" role="alert">
            {serverError}
          </p>
        )}

        <div className="dialog__actions">
          <button type="button" className="btn btn--ghost" onClick={onClose}>
            Cancelar
          </button>
          <button type="submit" className="btn btn--primary" disabled={saving}>
            {saving ? 'Guardando…' : contact ? 'Guardar cambios' : 'Crear contacto'}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
