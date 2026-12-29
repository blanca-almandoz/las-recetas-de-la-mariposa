import recipes from '../public/data/recipes.json'

const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

// Una receta es estrella si alguna de sus etiquetas (columna "colecciones" del
// Excel) contiene "estrella" (así vale "Receta estrella", "Recetas estrella"…).
export const isFeaturedRecipe = (recipe) =>
  (recipe.collections || []).some((tag) => norm(tag).includes('estrella'))

// Ids de las recetas estrella, calculados a partir del Excel (antes era una
// lista fija; ahora viene del dato).
const featuredIds = new Set(
  recipes.filter(isFeaturedRecipe).map((recipe) => String(recipe.id))
)

export function isFeatured(id) {
  return featuredIds.has(String(id))
}
