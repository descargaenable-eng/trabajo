import { useState } from 'react';
import { Dialog } from './Dialog';

export function ConfirmDelete({ contact, onConfirm, onClose }) {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');

  const confirm = async () => {
    setDeleting(true);
    setError('');
    try {
      await onConfirm(contact);
    } catch (err) {
      setError(err.message);
      setDeleting(false);
    }
  };

  return (
    <Dialog onClose={onClose} labelledBy="confirm-title" className="dialog--small">
      <div className="form">
        <h2 id="confirm-title">¿Eliminar a {contact.name}?</h2>
        <p>Saldrá de tu agenda. Podrás deshacerlo durante unos segundos.</p>
        {error && (
          <p className="form__alert" role="alert">
            {error}
          </p>
        )}
        <div className="dialog__actions">
          <button className="btn btn--ghost" onClick={onClose} data-autofocus>
            Cancelar
          </button>
          <button className="btn btn--danger" onClick={confirm} disabled={deleting}>
            {deleting ? 'Eliminando…' : 'Sí, eliminar'}
          </button>
        </div>
      </div>
    </Dialog>
  );
}
