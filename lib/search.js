import Fuse from 'fuse.js'
import { CATEGORY_LABELS } from './categories.js'

// Quita tildes y pasa a minúsculas, para que "lubina" encuentre "Lubina" y
// "platano" encuentre "plátano".
function normalize(s) {
  return String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

// Construye el documento buscable de una receta: además del título, incluye
// los ingredientes (aplanados), la categoría (su etiqueta en español) y el
// autor, todo normalizado. `recipe` se conserva para devolver el objeto
// original en los resultados.
function toSearchDoc(recipe) {
  const ingredients = Object.values(recipe.ingredients || {})
    .flat()
    .join(' ')
  const categoryLabel = CATEGORY_LABELS[recipe.category] || recipe.category || ''
  return {
    recipe,
    title: normalize(recipe.title),
    ingredients: normalize(ingredients),
    category: normalize(categoryLabel),
    author: normalize(recipe.author),
  }
}

// Orden de relevancia de una coincidencia exacta: primero los títulos que
// empiezan por la query, luego los que la contienen, y al final las que casan
// solo por ingrediente / categoría / autor.
function exactRank(doc, q) {
  if (doc.title.startsWith(q)) return 0
  if (doc.title.includes(q)) return 1
  return 2
}

// Opciones del fuzzy (fallback). `threshold` da tolerancia a erratas
// (0 = exacto, 1 = cualquier cosa) e `ignoreLocation` permite encontrar la
// coincidencia en cualquier parte del texto.
const FUSE_OPTIONS = {
  includeScore: false,
  ignoreLocation: true,
  threshold: 0.3,
  minMatchCharLength: 2,
  keys: [
    { name: 'title', weight: 0.6 },
    { name: 'ingredients', weight: 0.25 },
    { name: 'category', weight: 0.1 },
    { name: 'author', weight: 0.05 },
  ],
}

// Busca recetas por título, ingredientes, categoría o autor.
// Estrategia híbrida:
//   1) coincidencia exacta por subcadena (sin tildes): precisa y ordenada por
//      relevancia del título;
//   2) si no hay ninguna, cae al fuzzy para tolerar erratas ("lubna" -> Lubina).
// Con la query vacía devuelve todas las recetas (una copia, para no mutar el
// array original al ordenar fuera).
export function searchRecipes(query, recipes) {
  const q = normalize(query).trim()
  if (!q) return [...recipes]

  const docs = recipes.map(toSearchDoc)

  const exact = docs.filter(
    (d) =>
      d.title.includes(q) ||
      d.ingredients.includes(q) ||
      d.category.includes(q) ||
      d.author.includes(q)
  )

  if (exact.length) {
    return exact
      .sort((a, b) => exactRank(a, q) - exactRank(b, q))
      .map((d) => d.recipe)
  }

  const fuse = new Fuse(docs, FUSE_OPTIONS)
  return fuse.search(q).map((result) => result.item.recipe)
}
