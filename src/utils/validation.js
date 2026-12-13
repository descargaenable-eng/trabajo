// Validación del formulario. Funciones puras: entran datos, salen errores.

export const GROUPS = ['Familia', 'Amigos', 'Estudio', 'Trabajo'];
export const MAX_NOTES = 160;

export const onlyDigits = (value = '') => value.replace(/\D/g, '');

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS = /^\+?[\d\s()-]+$/;

// Deja el formulario limpio antes de guardarlo.
export function cleanContact(values) {
  const text = (v) => (v ?? '').trim().replace(/\s+/g, ' ');
  return {
    name: text(values.name),
    phone: text(values.phone),
    email: text(values.email).toLowerCase(),
    group: values.group,
    role: text(values.role),
    city: text(values.city),
    notes: (values.notes ?? '').trim(),
    favorite: Boolean(values.favorite),
  };
}

// Devuelve { campo: mensaje }. Un objeto vacío significa que todo está bien.
export function validateContact(values, contacts = [], currentId = null) {
  const data = cleanContact(values);
  const errors = {};
  const others = contacts.filter((c) => c.id !== currentId);

  if (!data.name) errors.name = 'Escribe el nombre.';
  else if (data.name.length < 3) errors.name = 'El nombre necesita al menos 3 letras.';
  else if (!/\p{L}/u.test(data.name)) errors.name = 'El nombre debe tener letras.';

  const digits = onlyDigits(data.phone);
  if (!data.phone) errors.phone = 'Escribe el teléfono.';
  else if (!PHONE_CHARS.test(data.phone)) errors.phone = 'Usa solo números, espacios, +, ( ) o -.';
  else if (digits.length < 7 || digits.length > 15) errors.phone = 'El teléfono debe tener entre 7 y 15 dígitos.';
  else {
    const twin = others.find((c) => onlyDigits(c.phone) === digits);
    if (twin) errors.phone = `Ese número ya es de ${twin.name}.`;
  }

  if (data.email && !EMAIL.test(data.email)) errors.email = 'Revisa el correo, por ejemplo: nombre@correo.com';
  if (!GROUPS.includes(data.group)) errors.group = 'Elige un grupo.';
  if (data.notes.length > MAX_NOTES) errors.notes = `Máximo ${MAX_NOTES} caracteres.`;

  return errors;
}
