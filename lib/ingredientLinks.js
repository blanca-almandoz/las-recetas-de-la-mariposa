import recipes from '../public/data/recipes.json'
import { slugify } from './slug.js'

const norm = (value) =>
  (value || '')
    .toString()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()

// Índice: título de receta (normalizado) -> { category, slug }. Se construye una
// sola vez a partir de las recetas ya existentes. Objeto sin prototipo para que
// cualquier título valga como clave sin chocar con propiedades heredadas.
const titleIndex = Object.create(null)
for (const recipe of recipes) {
  const key = norm(recipe.title)
  if (key && !(key in titleIndex)) {
    titleIndex[key] = {
      category: recipe.category,
      slug: slugify(recipe.title),
    }
  }
}

// Busca la receta cuyo título coincide con `target` (tolerante a tildes/mayúsculas).
function resolveTarget(target) {
  return titleIndex[norm(target)] || null
}

/**
 * Parte el texto de un ingrediente en segmentos para poder pintar enlaces.
 * Los trozos marcados con {{...}} se convierten en enlaces a otra receta:
 *   - {{Bechamel}}              -> enlaza a la receta "Bechamel".
 *   - {{bechamel casera|Bechamel}} -> muestra "bechamel casera", enlaza a "Bechamel".
 * Si el título no corresponde a ninguna receta, se muestra como texto normal.
 *
 * Devuelve un array de segmentos: { text } (texto plano) o { text, href } (enlace).
 */
export function parseIngredient(text) {
  const str = String(text || '')
  const segments = []
  const re = /\{\{([^}]+)\}\}/g
  let lastIndex = 0
  let match

  while ((match = re.exec(str)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: str.slice(lastIndex, match.index) })
    }

    const inner = match[1]
    const pipe = inner.indexOf('|')
    const display = (pipe >= 0 ? inner.slice(0, pipe) : inner).trim()
    const target = (pipe >= 0 ? inner.slice(pipe + 1) : inner).trim()
    const hit = resolveTarget(target)

    if (hit) {
      segments.push({
        text: display,
        href: `/recipes/${hit.category}/${hit.slug}`,
      })
    } else {
      // Sin receta correspondiente: se muestra el texto sin enlace.
      segments.push({ text: display })
    }

    lastIndex = re.lastIndex
  }

  if (lastIndex < str.length) {
    segments.push({ text: str.slice(lastIndex) })
  }

  return segments
}
