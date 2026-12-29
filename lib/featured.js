// Recetas estrella (destacadas). Para cambiar las destacadas, edita esta lista
// con los ids de las recetas (columna id del Excel). De momento son 5.
export const FEATURED_IDS = [
  '100', // Brownie
  '58', // Patatas a la riojana
  '28', // Albóndigas
  '145', // Sopa sana
  '105', // Tarta de zanahoria
]

export function isFeatured(id) {
  return FEATURED_IDS.includes(String(id))
}
