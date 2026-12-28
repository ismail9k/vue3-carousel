import { describe, expect, it } from 'vitest'

import { getCanonicalIndex } from './getCanonicalIndex'

describe('getCanonicalIndex', () => {
  it('keeps an index that is already in range', () => {
    expect(getCanonicalIndex(3, 10)).toBe(3)
  })

  it('maps an index past either end back into range', () => {
    expect(getCanonicalIndex(10, 10)).toBe(0)
    expect(getCanonicalIndex(-1, 10)).toBe(9)
  })

  it('returns zero when there are no slides', () => {
    expect(getCanonicalIndex(0, 0)).toBe(0)
  })
})
