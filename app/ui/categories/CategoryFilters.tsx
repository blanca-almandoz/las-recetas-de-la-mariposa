'use client'

import { useMemo, useState } from 'react'
import clsx from 'clsx'
import { Recipe } from '@/lib/types'
import { CardContainer } from '../card/CardContainer'
import { pageWidth } from '../topLevelWrapper/styles.css'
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

export const CategoryFilters = ({
  recipes,
  hideFeaturedBadge = false,
}: {
  recipes: Recipe[]
  hideFeaturedBadge?: boolean
}) => {
  // Varias dificultades combinables; el toggle de tiempo es independiente.
  const [difficulties, setDifficulties] = useState<string[]>([])
  const [quickOnly, setQuickOnly] = useState(false)

  const hasActiveFilters = difficulties.length > 0 || quickOnly

  const resetFilters = () => {
    setDifficulties([])
    setQuickOnly(false)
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
        return true
      }),
    [recipes, difficulties, quickOnly]
  )

  return (
    <>
      <div className={pageWidth}>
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
          {hasActiveFilters && (
            <button type="button" className={resetButton} onClick={resetFilters}>
              Limpiar filtros
            </button>
          )}
        </div>

        <p className={countLine} aria-live="polite">
          {filtered.length} {filtered.length === 1 ? 'receta' : 'recetas'}
        </p>
      </div>

      {filtered.length ? (
        <div className={resultsSlot}>
          <CardContainer
            recipes={filtered}
            hideFeaturedBadge={hideFeaturedBadge}
          />
        </div>
      ) : (
        <div className={pageWidth}>
          <p className={emptyState}>No hay recetas con estos filtros.</p>
        </div>
      )}
    </>
  )
}
