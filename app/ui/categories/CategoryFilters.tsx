'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { Recipe } from '@/lib/types'
import { CardContainer } from '../card/CardContainer'
import {
  filterBar,
  chip,
  chipActive,
  resultsSlot,
  countLine,
  resetButton,
  emptyState,
} from './CategoryFilters.styles.css'

const DIFFICULTIES = ['Fácil', 'Medio', 'Difícil'] as const
const MAX_QUICK_MINUTES = 30

// No hay un campo "horno" en los datos, así que se detecta por el texto de los
// pasos (y el título): horno, hornear, horneado… (evita "hornillo").
const OVEN_REGEX = /horn[oea]/
const isOvenRecipe = (recipe: Recipe) => {
  const text = `${Object.values(recipe.steps).flat().join(' ')} ${recipe.title}`
  return OVEN_REGEX.test(text.toLowerCase())
}

export const CategoryFilters = ({ recipes }: { recipes: Recipe[] }) => {
  // Varias dificultades combinables; los toggles de tiempo y horno son independientes.
  const [difficulties, setDifficulties] = useState<string[]>([])
  const [quickOnly, setQuickOnly] = useState(false)
  const [ovenOnly, setOvenOnly] = useState(false)

  const hasActiveFilters = difficulties.length > 0 || quickOnly || ovenOnly

  const resetFilters = () => {
    setDifficulties([])
    setQuickOnly(false)
    setOvenOnly(false)
  }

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
        if (ovenOnly && !isOvenRecipe(recipe)) {
          return false
        }
        return true
      }),
    [recipes, difficulties, quickOnly, ovenOnly]
  )

  return (
    <>
      <div className={filterBar} role="group" aria-label="Filtros de recetas">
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
        <button
          type="button"
          aria-pressed={quickOnly}
          className={clsx(chip, quickOnly && chipActive)}
          onClick={() => setQuickOnly((value) => !value)}
        >
          Menos de 30 min
        </button>
        <button
          type="button"
          aria-pressed={ovenOnly}
          className={clsx(chip, ovenOnly && chipActive)}
          onClick={() => setOvenOnly((value) => !value)}
        >
          Horno
        </button>
      </div>

      <div className={countLine}>
        <span aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'receta' : 'recetas'}
        </span>
        {hasActiveFilters && (
          <button type="button" className={resetButton} onClick={resetFilters}>
            Limpiar filtros
          </button>
        )}
      </div>

      {filtered.length ? (
        <div className={resultsSlot}>
          <CardContainer recipes={filtered} hasCategory />
        </div>
      ) : (
        <p className={emptyState}>No hay recetas con estos filtros.</p>
      )}
    </>
  )
}
