const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

// Coincide si alguna etiqueta de la receta contiene `tag` (tolerante a
// singular/plural y acentos): 'estrella' casa con "Receta estrella", etc.
const hasTag = (recipe, tag) =>
  (recipe.collections || []).some((item) => norm(item).includes(norm(tag)))

// Colecciones destacadas (los chips de la sección "¿Qué quieres comer hoy?").
// Todas vienen del Excel:
// - Recetas estrella y Cenas ligeras: etiquetas de la columna "colecciones" (I).
// - Purés y cremas: valor del subgrupo (columna J).
export const COLLECTIONS = [
  {
    slug: 'recetas-estrella',
    label: 'Recetas estrella',
    match: (recipe) => hasTag(recipe, 'estrella'),
  },
  {
    slug: 'pures-y-cremas',
    label: 'Purés y sopas',
    match: (recipe) => norm(recipe.subgroup).includes('pure'),
  },
  {
    slug: 'cenas-ligeras',
    label: 'Cenas ligeras',
    match: (recipe) => hasTag(recipe, 'liger'),
  },
  {
    slug: 'navidad',
    label: 'Navidad',
    match: (recipe) => hasTag(recipe, 'navidad'),
  },
]

export function getCollection(slug) {
  return COLLECTIONS.find((collection) => collection.slug === slug)
}
