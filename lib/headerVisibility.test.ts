import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { nextHeaderState } from './headerVisibility'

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
