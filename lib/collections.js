import { FEATURED_IDS } from './featured.js'

const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

// Colecciones destacadas (los chips de la sección "¿Qué quieres comer hoy?").
// Cada una resuelve a un conjunto de recetas mediante `match`.
//
// - Recetas estrella: las marcadas a mano en lib/featured.js (por id).
// - Purés y cremas: las que tienen ese subgrupo en el Excel (campo `subgroup`,
//   que hay que mapear en lib/sheet.js y regenerar recipes.json).
// - Cenas ligeras: las etiquetadas en la columna "colecciones" del Excel
//   (campo `collections`, también pendiente de mapear + regenerar).
export const COLLECTIONS = [
  {
    slug: 'recetas-estrella',
    label: 'Recetas estrella',
    match: (recipe) => FEATURED_IDS.includes(String(recipe.id)),
  },
  {
    slug: 'pures-y-cremas',
    label: 'Purés y cremas',
    match: (recipe) => norm(recipe.subgroup) === norm('Purés y cremas'),
  },
  {
    slug: 'cenas-ligeras',
    label: 'Cenas ligeras',
    match: (recipe) =>
      (recipe.collections || []).some((tag) => norm(tag) === norm('Cena ligera')),
  },
]

export function getCollection(slug) {
  return COLLECTIONS.find((collection) => collection.slug === slug)
}
