import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  isStickyHeader,
  nextHeaderState,
  shouldScrollToTop,
} from './headerVisibility'

const HEIGHT = 200

describe('nextHeaderState', () => {
  it('se esconde al bajar', () => {
    const state = nextHeaderState({ hidden: false, lastY: 500 }, 600, HEIGHT)
    assert.deepEqual(state, { hidden: true, lastY: 600 })
  })

  it('reaparece al subir aunque estés muy abajo', () => {
    const state = nextHeaderState({ hidden: true, lastY: 5000 }, 4950, HEIGHT)
    assert.deepEqual(state, { hidden: false, lastY: 4950 })
  })

  it('siempre es visible arriba del todo', () => {
    const state = nextHeaderState({ hidden: true, lastY: 50 }, 120, HEIGHT)
    assert.equal(state.hidden, false)
  })

  it('ignora los movimientos pequeños', () => {
    const previous = { hidden: true, lastY: 500 }
    assert.equal(nextHeaderState(previous, 497, HEIGHT), previous)
  })
})

describe('shouldScrollToTop', () => {
  it('vuelve arriba al navegar a otra página', () => {
    assert.equal(shouldScrollToTop('/a', '/b', null), true)
  })

  it('respeta el scroll en Atrás/Adelante', () => {
    assert.equal(shouldScrollToTop('/b', '/a', '/a'), false)
  })

  it('no hace nada si la ruta no cambia', () => {
    assert.equal(shouldScrollToTop('/a', '/a', null), false)
  })
})

describe('isStickyHeader', () => {
  it('es sticky en listados con scroll largo', () => {
    for (const path of ['/recipes/main', '/coleccion/veganas', '/search']) {
      assert.equal(isStickyHeader(path, 3000, 800), true, path)
    }
  })

  it('no es sticky en un listado corto', () => {
    assert.equal(isStickyHeader('/recipes/main', 1600, 800), false)
  })

  it('nunca es sticky en el home ni en el detalle', () => {
    assert.equal(isStickyHeader('/', 5000, 800), false)
    assert.equal(isStickyHeader('/recipes/main/lentejas', 5000, 800), false)
  })
})
