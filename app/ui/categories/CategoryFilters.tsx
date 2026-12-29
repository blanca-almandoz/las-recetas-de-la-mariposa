'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { Recipe } from '@/lib/types'
import { CardContainer } from '../card/CardContainer'
import {
  filterBar,
  filterGroup,
  filterLabel,
  chip,
  chipActive,
  emptyState,
} from './CategoryFilters.styles.css'

const DIFFICULTIES = ['Fácil', 'Medio', 'Difícil'] as const
const MAX_QUICK_MINUTES = 30

export const CategoryFilters = ({ recipes }: { recipes: Recipe[] }) => {
  // Varias dificultades combinables; el toggle de tiempo es independiente.
  const [difficulties, setDifficulties] = useState<string[]>([])
  const [quickOnly, setQuickOnly] = useState(false)

  const toggleDifficulty = (value: string) =>
    setDifficulties((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    )

  const filtered = useMemo(
    () =>
      recipes.filter((recipe) => {
        if (difficulties.length && !difficulties.includes(recipe.difficulty)) {
          return false
        }
        if (quickOnly && parseInt(recipe.time, 10) >= MAX_QUICK_MINUTES) {
          return false
        }
        return true
      }),
    [recipes, difficulties, quickOnly]
  )

  return (
    <>
      <div className={filterBar} role="group" aria-label="Filtros de recetas">
        <div className={filterGroup}>
          <span className={filterLabel}>Dificultad</span>
          {DIFFICULTIES.map((value) => {
            const active = difficulties.includes(value)
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                className={clsx(chip, active && chipActive)}
                onClick={() => toggleDifficulty(value)}
              >
                {value}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          aria-pressed={quickOnly}
          className={clsx(chip, quickOnly && chipActive)}
          onClick={() => setQuickOnly((value) => !value)}
        >
          Menos de 30 min
        </button>
      </div>

      {filtered.length ? (
        <CardContainer recipes={filtered} hasCategory />
      ) : (
        <p className={emptyState}>No hay recetas con estos filtros.</p>
      )}
    </>
  )
}
