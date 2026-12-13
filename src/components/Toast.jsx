import { useEffect } from 'react';
import { X } from 'lucide-react';

// Aviso temporal. Con `action` muestra un botón (por ejemplo "Deshacer").
export function Toast({ toast, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, toast.action ? 7000 : 3500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  return (
    <div className={`toast ${toast.kind === 'error' ? 'toast--error' : ''}`}>
      <span>{toast.text}</span>
      {toast.action && (
        <button
          onClick={() => {
            onClose();
            toast.action.run();
          }}
        >
          {toast.action.label}
        </button>
      )}
      <button onClick={onClose} aria-label="Cerrar aviso">
        <X size={16} />
      </button>
    </div>
  );
}
