import clsx from 'clsx'
import { featuredBadge, featuredBadgeWithBack } from './styles.css'

// Insignia dorada que marca una receta como "estrella".
// withBackButton: la foto lleva la flecha de "Atrás" (detalle en móvil).
export const FeaturedBadge = ({
  withBackButton = false,
}: {
  withBackButton?: boolean
}) => (
  <span
    className={clsx(featuredBadge, withBackButton && featuredBadgeWithBack)}
    title="Receta estrella"
    aria-label="Receta estrella"
  >
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="#F5B301"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M12 2.2l2.95 5.98 6.6.96-4.78 4.66 1.13 6.57L12 17.25l-5.9 3.1 1.13-6.57L2.45 9.14l6.6-.96z" />
    </svg>
  </span>
)
