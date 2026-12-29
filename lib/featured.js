import recipes from '../public/data/recipes.json'

const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

// Etiqueta (en la columna "colecciones" del Excel) que marca una receta estrella.
export const FEATURED_TAG = 'recetas estrella'

// Ids de las recetas estrella, calculados a partir de la columna del Excel.
// (Antes era una lista fija; ahora viene del dato.)
const featuredIds = new Set(
  recipes
    .filter((recipe) =>
      (recipe.collections || []).some((tag) => norm(tag) === norm(FEATURED_TAG))
    )
    .map((recipe) => String(recipe.id))
)

export function isFeatured(id) {
  return featuredIds.has(String(id))
}
