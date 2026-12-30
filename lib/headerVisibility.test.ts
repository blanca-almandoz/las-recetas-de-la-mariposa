import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { nextHeaderState, shouldScrollToTop } from './headerVisibility'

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
