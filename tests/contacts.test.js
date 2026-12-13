import test from 'node:test';
import assert from 'node:assert/strict';
import { filterContacts, sortContacts, groupByLetter, whatsappUrl, toVCard } from '../src/utils/contacts.js';
import { validateContact } from '../src/utils/validation.js';
import { panelFor } from '../src/utils/panel.js';
import { createContactService, STORAGE_KEY } from '../src/services/contactService.js';

const list = [
  { id: '1', name: 'Ángela Ríos', phone: '310 000 0001', group: 'Familia', favorite: true },
  { id: '2', name: 'bruno Paz', phone: '310 000 0002', group: 'Amigos', favorite: false },
];
const valid = { name: 'Carla Soto', phone: '311 222 3333', email: '', group: 'Amigos' };

const memory = () => {
  const data = new Map();
  return {
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => data.set(k, v),
    removeItem: (k) => data.delete(k),
  };
};
const service = (storage = memory(), ok = true) =>
  createContactService({
    storage,
    url: 'data.json',
    latency: { normal: 0, lenta: 0, vacia: 0, error: 0 },
    fetcher: async () => ({ ok, status: ok ? 200 : 500, json: async () => ({ contacts: list }) }),
  });

test('buscar ignora tildes y encuentra por teléfono', () => {
  assert.equal(filterContacts(list, { query: 'angela' })[0].id, '1');
  assert.equal(filterContacts(list, { query: '0002' })[0].id, '2');
  assert.equal(filterContacts(list, { group: 'Favoritos' }).length, 1);
});

test('ordena en español y agrupa por letra', () => {
  assert.deepEqual(sortContacts(list, 'za').map((c) => c.id), ['2', '1']);
  assert.deepEqual(groupByLetter(sortContacts(list)).map((s) => s.letter), ['A', 'B']);
});

test('valida campos obligatorios y teléfonos repetidos', () => {
  assert.deepEqual(validateContact(valid, list), {});
  assert.ok(validateContact({ ...valid, name: '' }, list).name);
  assert.ok(validateContact({ ...valid, email: 'mal@' }, list).email);
  assert.match(validateContact({ ...valid, phone: '3100000001' }, list).phone, /Ángela/);
  // Al editar, su propio número no cuenta como repetido.
  assert.deepEqual(validateContact({ ...valid, phone: '3100000001' }, list, '1'), {});
});

test('enlaces, vCard y dibujo estable', () => {
  assert.equal(whatsappUrl('310 000 0001'), 'https://wa.me/573100000001');
  assert.ok(toVCard({ name: 'A;B', phone: '1' }).includes(String.raw`FN:A\;B`));
  assert.deepEqual(panelFor('Ana'), panelFor('Ana'));
});

test('CRUD completo sobre el servicio', async () => {
  const api = service();
  assert.equal((await api.list()).length, 2);
  const created = await api.create(valid);
  await api.update(created.id, { name: 'Carla S.' });
  assert.equal((await api.list()).at(-1).name, 'Carla S.');
  await api.remove(created.id);
  assert.equal((await api.list()).length, 2);
  await api.restore(created);
  assert.equal((await api.list()).length, 3);
});

test('errores: HTTP, escenario de fallo, escritura rechazada y cancelación', async () => {
  await assert.rejects(service(memory(), false).list(), /500/);

  const storage = memory();
  const api = service(storage);
  api.configure({ mode: 'error' });
  await assert.rejects(api.list(), /servidor/);
  api.configure({ mode: 'vacia' });
  assert.deepEqual(await api.list(), []);
  api.configure({ mode: 'normal', failWrites: true });
  await assert.rejects(api.create(valid), /rechazó/);
  assert.equal(storage.getItem(STORAGE_KEY), null, 'no se guardó nada');

  const controller = new AbortController();
  controller.abort();
  await assert.rejects(api.list({ signal: controller.signal }), { name: 'AbortError' });
});

test('un guardado dañado se recupera desde el JSON', async () => {
  const storage = memory();
  storage.setItem(STORAGE_KEY, '{roto');
  assert.equal((await service(storage).list()).length, 2);
});
