import { useEffect, useRef } from 'react';

// Envoltura del <dialog> nativo: atrapa el foco, cierra con Esc y devuelve el foco al salir.
export function Dialog({ onClose, className = '', labelledBy, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    return () => {
      dialog.close();
      opener?.focus?.();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      className={`dialog ${className}`}
      aria-labelledby={labelledBy}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => {
        if (event.target === ref.current) onClose(); // clic en el fondo oscuro
      }}
    >
      {children}
    </dialog>
  );
}
