// Capa de servicio: TODO el consumo asíncrono vive aquí.
// La interfaz nunca toca fetch ni localStorage directamente.

export const STORAGE_KEY = 'parche.contactos.v1';

// Cuánto "tarda el servidor" (ms) en cada escenario del simulador.
const LATENCY = { normal: 700, lenta: 3500, vacia: 700, error: 900 };

// Promesa que se resuelve después de `ms`. Si la señal se aborta, se rechaza.
export function wait(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Petición cancelada', 'AbortError'));
      return;
    }
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Petición cancelada', 'AbortError'));
      },
      { once: true },
    );
  });
}

// Fábrica del servicio. Recibe sus dependencias para poder probarlo sin navegador.
export function createContactService({ storage, fetcher, url, latency = LATENCY }) {
  // Escenario actual del simulador (para demostrar los estados de la interfaz).
  const simulation = { mode: 'normal', failWrites: false };

  function readStore() {
    try {
      const saved = JSON.parse(storage.getItem(STORAGE_KEY));
      return Array.isArray(saved) ? saved : null;
    } catch {
      return null; // JSON dañado: se vuelve a cargar el archivo original.
    }
  }

  function writeStore(contacts) {
    storage.setItem(STORAGE_KEY, JSON.stringify(contacts));
  }

  // Descarga el JSON semilla servido junto a la aplicación.
  async function fetchSeed(signal) {
    const response = await fetcher(url, { signal });
    if (!response.ok) {
      throw new Error(`El servidor respondió ${response.status} al pedir los contactos.`);
    }
    const data = await response.json();
    if (!Array.isArray(data?.contacts)) {
      throw new Error('El archivo de contactos no tiene el formato esperado.');
    }
    return data.contacts;
  }

  // Simula el viaje al servidor de una operación de escritura.
  async function simulateWrite() {
    await wait(latency[simulation.mode]);
    if (simulation.failWrites) {
      throw new Error('El servidor rechazó el cambio. Intenta de nuevo.');
    }
  }

  // Lo que hay guardado; si aún no hay nada, primero trae la semilla.
  async function currentList() {
    return readStore() ?? (await fetchSeed());
  }

  return {
    configure(options) {
      Object.assign(simulation, options);
    },
    getSimulation() {
      return { ...simulation };
    },

    // READ
    async list({ signal } = {}) {
      await wait(latency[simulation.mode], signal);
      if (simulation.mode === 'error') {
        throw new Error('No hay respuesta del servidor. Revisa tu conexión.');
      }
      if (simulation.mode === 'vacia') return [];

      const saved = readStore();
      if (saved) return saved;

      const seed = await fetchSeed(signal);
      writeStore(seed);
      return seed;
    },

    // CREATE
    async create(data) {
      await simulateWrite();
      const contact = { favorite: false, ...data, id: crypto.randomUUID() };
      writeStore([...(await currentList()), contact]);
      return contact;
    },

    // UPDATE
    async update(id, changes) {
      await simulateWrite();
      const contacts = await currentList();
      const previous = contacts.find((c) => c.id === id);
      if (!previous) throw new Error('Ese contacto ya no existe.');
      const updated = { ...previous, ...changes, id };
      writeStore(contacts.map((c) => (c.id === id ? updated : c)));
      return updated;
    },

    // DELETE
    async remove(id) {
      await simulateWrite();
      writeStore((await currentList()).filter((c) => c.id !== id));
      return id;
    },

    // Deshacer un borrado.
    async restore(contact) {
      await simulateWrite();
      const others = (await currentList()).filter((c) => c.id !== contact.id);
      writeStore([...others, contact]);
      return contact;
    },

    // Volver a los datos de ejemplo.
    reset() {
      storage.removeItem(STORAGE_KEY);
    },
  };
}
