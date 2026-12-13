// Instancia única del servicio, conectada al navegador.
import { createContactService } from './contactService.js';

export const contactService = createContactService({
  storage: window.localStorage,
  fetcher: (url, options) => window.fetch(url, options),
  url: `${import.meta.env.BASE_URL}data/contacts.json`,
});

// Permite abrir un escenario por URL: ?sim=error | vacia | lenta
const scenario = new URLSearchParams(window.location.search).get('sim');
if (['lenta', 'vacia', 'error'].includes(scenario)) {
  contactService.configure({ mode: scenario });
}
