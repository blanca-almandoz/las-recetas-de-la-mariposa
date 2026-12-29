'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { Card } from '../card/Card'
import { stylesTitle } from '../card/styles.css'
import { slugify } from '@/lib/slug'
import { isFeatured } from '@/lib/featured'
import type { ShelfRecipe } from '../favorites/Shelf'
import { recSection, recChips, recChip, recChipActive, recGrid } from './styles.css'

type RecChip = {
  id: string
  label: string
  predicate: (recipe: ShelfRecipe) => boolean
}

// De momento solo "Recetas estrella". Para añadir más chips (subtipos del Excel:
// carne y aves, pescado, italiano…) se añaden entradas aquí con su predicado;
// eso requerirá que el subtipo venga en los datos de cada receta.
const CHIPS: RecChip[] = [
  { id: 'estrella', label: 'Recetas estrella', predicate: (recipe) => isFeatured(recipe.id) },
]

export function Recommendations({ recipes }: { recipes: ShelfRecipe[] }) {
  const [activeId, setActiveId] = useState(CHIPS[0].id)
  const active = CHIPS.find((chip) => chip.id === activeId) ?? CHIPS[0]

  const filtered = useMemo(
    () => recipes.filter(active.predicate),
    [recipes, active]
  )

  if (!filtered.length) return null

  return (
    <section className={recSection} aria-labelledby="recomendaciones-heading">
      <h2 id="recomendaciones-heading" className={stylesTitle}>
        ¿Qué quieres comer hoy?
      </h2>

      <div className={recChips} role="group" aria-label="Recomendaciones">
        {CHIPS.map((chip) => {
          const isActive = chip.id === activeId
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={isActive}
              className={clsx(recChip, isActive && recChipActive)}
              onClick={() => setActiveId(chip.id)}
            >
              {chip.label}
            </button>
          )
        })}
      </div>

      <div className={recGrid}>
        {filtered.map((recipe) => (
          <Card
            key={recipe.id}
            id={recipe.id}
            title={recipe.title}
            time={recipe.time}
            image={recipe.image}
            category={recipe.category}
            difficulty={recipe.difficulty}
            pathname={`recipes/${recipe.category}/${slugify(recipe.title)}`}
          />
        ))}
      </div>
    </section>
  )
}
