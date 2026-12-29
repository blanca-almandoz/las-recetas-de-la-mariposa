const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

const hasTag = (recipe, tag) =>
  (recipe.collections || []).some((item) => norm(item) === norm(tag))

// Colecciones destacadas (los chips de la sección "¿Qué quieres comer hoy?").
// Todas vienen del Excel:
// - Recetas estrella y Cenas ligeras: etiquetas de la columna "colecciones" (I).
// - Purés y cremas: valor del subgrupo (columna J).
export const COLLECTIONS = [
  {
    slug: 'recetas-estrella',
    label: 'Recetas estrella',
    match: (recipe) => hasTag(recipe, 'recetas estrella'),
  },
  {
    slug: 'pures-y-cremas',
    label: 'Purés y cremas',
    match: (recipe) => norm(recipe.subgroup) === norm('Purés y cremas'),
  },
  {
    slug: 'cenas-ligeras',
    label: 'Cenas ligeras',
    match: (recipe) => hasTag(recipe, 'cenas ligeras'),
  },
]

export function getCollection(slug) {
  return COLLECTIONS.find((collection) => collection.slug === slug)
}
