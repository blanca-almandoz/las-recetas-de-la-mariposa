// Convierte el título de una receta en un "slug" apto para la URL:
// sin tildes, en minúsculas y con guiones. P. ej. "Lubina al horno" ->
// "lubina-al-horno". Los 159 títulos actuales generan slugs únicos.
export function slugify(str) {
  return String(str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}
