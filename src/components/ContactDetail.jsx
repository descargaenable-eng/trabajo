import { Download, Mail, MessageCircle, Pencil, Phone, Trash2, X } from 'lucide-react';
import { toVCard, whatsappUrl } from '../utils/contacts';
import { onlyDigits } from '../utils/validation';
import { Dialog } from './Dialog';
import { Avatar } from './Avatar';

function downloadVCard(contact) {
  const url = URL.createObjectURL(new Blob([toVCard(contact)], { type: 'text/vcard' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: `${contact.name}.vcf` });
  link.click();
  URL.revokeObjectURL(url);
}

export function ContactDetail({ contact, onClose, onEdit, onDelete }) {
  const { name, phone, email, group, role, city, notes } = contact;
  const rows = [
    ['Teléfono', phone],
    ['Correo', email],
    ['Ciudad', city],
    ['Notas', notes],
  ].filter(([, value]) => value);

  return (
    <Dialog onClose={onClose} labelledBy="detail-title" className="dialog--drawer">
      <button className="icon-btn dialog__close" onClick={onClose} aria-label="Cerrar">
        <X size={18} />
      </button>
      <div className="detail">
        <div className="detail__head">
          <Avatar name={name} large />
          <h2 id="detail-title">{name}</h2>
        </div>
        <p>
          <span className={`tag tag--${group}`}>{group}</span> {role}
        </p>

        <div className="detail__quick">
          <a className="btn btn--primary" href={`tel:${onlyDigits(phone)}`}>
            <Phone size={17} /> Llamar
          </a>
          <a className="btn btn--ghost" href={whatsappUrl(phone)} target="_blank" rel="noreferrer">
            <MessageCircle size={17} /> WhatsApp
          </a>
          {email && (
            <a className="btn btn--ghost" href={`mailto:${email}`}>
              <Mail size={17} /> Correo
            </a>
          )}
        </div>

        <dl>
          {rows.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>

        <div className="dialog__actions">
          <button className="btn btn--ghost" onClick={() => downloadVCard(contact)}>
            <Download size={17} /> Descargar .vcf
          </button>
          <button className="btn btn--ghost" onClick={() => onEdit(contact)}>
            <Pencil size={17} /> Editar
          </button>
          <button className="btn btn--danger" onClick={() => onDelete(contact)}>
            <Trash2 size={17} /> Eliminar
          </button>
        </div>
      </div>
    </Dialog>
  );
}
