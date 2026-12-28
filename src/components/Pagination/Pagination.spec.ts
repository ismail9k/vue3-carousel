import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

describe('Pagination.css', () => {
  // jsdom does no layout, so the stylesheet text is what can be asserted.
  const css = readFileSync(resolve(__dirname, 'Pagination.css'), 'utf8')

  it('keeps the CSS marker rules out of carousels nested in a slide', () => {
    // One scope holds every rule and ends where a nested carousel starts
    expect(css).toContain(
      '@scope (.carousel.has-native-pagination) to (:scope .carousel)'
    )
    expect(css.match(/\.has-native-pagination/g)).toHaveLength(1)
  })
})
