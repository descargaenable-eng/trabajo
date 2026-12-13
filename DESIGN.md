# DESIGN.md — Parche

Mundo visual: la chiva colombiana (tablas pintadas, geometría, colores plenos). Modo: aplicación de trabajo.

## Color
| Token | Valor | Uso |
|---|---|---|
| --cobalt | #1b2fa0 | barra lateral, acción principal |
| --sun | #ffc31f | encabezado, resaltado |
| --red | #d63221 | borrar, errores, foco |
| --green | #0b7a55 | WhatsApp |
| --ink | #10163f | texto |
| --ground | #eaeefd | fondo |

## Tipografía
Bricolage Grotesque (títulos) y Figtree (texto), servidas desde el proyecto.

## Formas
Tarjetas de 18px, diálogos de 24px, botones píldora. Sombra suave desplazada.

## Firma
Cada contacto tiene una "tabla pintada" SVG generada a partir de su nombre (6 paletas × 4 patrones). Las tarjetas se reacomodan con View Transitions. La chiva ilustra carga, error y vacío.

## Accesibilidad
Foco visible, `<dialog>` nativo, etiquetas en todos los controles, `prefers-reduced-motion`.
