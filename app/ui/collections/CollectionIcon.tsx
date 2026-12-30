// Iconos de las colecciones, compartidos por la sección "Para inspirarte" del
// home y por las etiquetas del detalle de la receta. Son puros (sin estado),
// así que sirven tanto en Server como en Client Components.

const StarIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="#F5B301"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 2.2l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.25l-5.9 3.1 1.13-6.57L2.45 9.14l6.6-.96z" />
  </svg>
)

const TreeIcon = () => (
  <svg
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinejoin="round"
    strokeLinecap="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path d="M12 3l4 4l-2 1l4 4l-3 1l4 4h-14l4 -4l-3 -1l4 -4l-2 -1z" />
    <path d="M12 17v4" />
  </svg>
)

// Devuelve el icono de la colección (o null si no tiene).
export const collectionIcon = (slug: string) => {
  if (slug === 'recetas-estrella') return <StarIcon />
  if (slug === 'navidad') return <TreeIcon />
  return null
}
