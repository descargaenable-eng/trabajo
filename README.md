# Parche · Agenda de contactos

Agenda de contactos con **CRUD simulado**, hecha con **React + Vite**.
Habilitación de Desarrollo de Aplicaciones Web y Sistemas Operativos (tema 3). Docente: José Janer Barbosa León.

## Instalación y ejecución
Requiere Node.js 20.19 o superior (o 22.12+).

```bash
npm install
npm run dev      # desarrollo: http://localhost:5173
npm test         # pruebas
npm run lint     # revisión del código
npm run build    # versión de producción en dist/
npm run preview  # sirve dist/
```

## Tecnologías
- React 19 (componentes funcionales, `useState`, `useReducer`, `useEffect`, `useRef`, `useCallback`)
- Vite
- JavaScript asíncrono: `fetch`, `async/await`, promesas, `AbortController`
- `localStorage` como base de datos simulada
- CSS propio (Grid, Flexbox, responsive), View Transitions API
- lucide-react (iconos), Fontsource (tipografías), pruebas con `node:test`

## Funcionalidades
- Listar contactos en tarjetas o en lista agrupada por letra.
- Crear, editar y eliminar, con validación y confirmación. El borrado se puede deshacer.
- Buscar sin importar tildes (nombre, teléfono, correo, ciudad, quién es), filtrar por grupo y favoritos, ordenar A–Z / Z–A.
- Detalle del contacto: llamar, WhatsApp, correo y descargar `.vcf`.
- Estados de **carga**, **error** (con reintento), **vacío** y **datos**.
- Simulador de servidor: red lenta, sin datos, error de carga y fallo al guardar.
- Atajos: `/` busca, `n` crea un contacto, `Esc` cierra.

## Consumo asíncrono
1. `useContacts` llama a `contactService.list()` dentro de un `useEffect`.
2. El servicio espera una latencia simulada y, si no hay nada guardado, pide `public/data/contacts.json` con `fetch`.
3. Guarda la respuesta en `localStorage` y la devuelve; el hook pasa a estado `ready` o `error`.
4. Crear, editar y eliminar son promesas: la interfaz cambia cuando el "servidor" responde. Solo el favorito es optimista (cambia antes y se revierte si falla).
5. Si la carga se repite o el componente se desmonta, `AbortController` cancela la anterior.

Escenarios por URL: `?sim=lenta`, `?sim=vacia`, `?sim=error`.

## Estructura
```
public/data/contacts.json   datos iniciales (JSON servido)
src/services/               consumo asíncrono y CRUD
src/hooks/useContacts.js    estado de los datos
src/pages/ContactsPage.jsx  página principal
src/components/             componentes reutilizables
src/utils/                  validación, búsqueda, dibujo y transición
tests/                      pruebas automáticas
```

## Despliegue
El repositorio incluye `.github/workflows/deploy.yml`. Al subirlo a GitHub, en **Settings → Pages** elegir **Source: GitHub Actions**; cada `push` a `main` publica el sitio.

- Repositorio: _pendiente_
- Sitio publicado: _pendiente_
