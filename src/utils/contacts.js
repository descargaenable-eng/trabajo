// Operaciones puras sobre la lista: buscar, filtrar, ordenar y agrupar.
import { onlyDigits } from './validation.js';

// "Ángel" y "angel" deben encontrarse igual: quita tildes y mayúsculas.
export const normalize = (text = '') => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export function filterContacts(contacts, { query = '', group = 'Todos' } = {}) {
  const words = normalize(query).trim();
  const digits = onlyDigits(query);

  return contacts.filter((c) => {
    if (group === 'Favoritos' && !c.favorite) return false;
    if (group !== 'Todos' && group !== 'Favoritos' && c.group !== group) return false;
    if (!words) return true;
    const text = normalize([c.name, c.email, c.role, c.city].join(' '));
    return text.includes(words) || (digits.length >= 3 && onlyDigits(c.phone).includes(digits));
  });
}

export function sortContacts(contacts, direction = 'az') {
  const sorted = [...contacts].sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));
  return direction === 'za' ? sorted.reverse() : sorted;
}

// [{ letter: 'A', items: [...] }, ...] respetando el orden recibido.
export function groupByLetter(contacts) {
  const sections = [];
  for (const contact of contacts) {
    const letter = normalize(contact.name).charAt(0).toUpperCase() || '#';
    const last = sections.at(-1);
    if (last?.letter === letter) last.items.push(contact);
    else sections.push({ letter, items: [contact] });
  }
  return sections;
}

export function initials(name = '') {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.charAt(0) + (parts.length > 1 ? parts.at(-1).charAt(0) : '')).toUpperCase();
}

// Enlace de WhatsApp: un celular colombiano (10 dígitos que empiezan por 3) lleva el 57.
export function whatsappUrl(phone) {
  const digits = onlyDigits(phone);
  return `https://wa.me/${digits.length === 10 && digits.startsWith('3') ? '57' : ''}${digits}`;
}

// Tarjeta de contacto estándar (.vcf) que abre el celular.
export function toVCard(c) {
  const safe = (v = '') => v.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${safe(c.name)}`,
    `TEL;TYPE=CELL:${safe(c.phone)}`,
    c.email && `EMAIL:${safe(c.email)}`,
    c.role && `TITLE:${safe(c.role)}`,
    c.notes && `NOTE:${safe(c.notes)}`,
    'END:VCARD',
  ]
    .filter(Boolean)
    .join('\r\n');
}
