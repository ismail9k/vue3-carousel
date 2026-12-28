import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

import { describe, expect, it } from 'vitest'

describe('Navigation.css', () => {
  // jsdom does no layout, so the stylesheet text is what can be asserted.
  const css = readFileSync(resolve(__dirname, 'Navigation.css'), 'utf8')

  it('declares the CSS button glyphs once, on :root, so a :root or .carousel rule overrides them', () => {
    const rootRule = css.match(/^:root \{([^}]*)\}/m)?.[1] ?? ''
    expect(rootRule).toMatch(/--vc-native-prev-icon:/)
    expect(rootRule).toMatch(/--vc-native-next-icon:/)
    // A default repeated on a more specific selector would beat the user's override
    expect(css.match(/--vc-native-(?:prev|next)-icon:/g)).toHaveLength(2)
  })

  it('keeps the CSS button rules out of carousels nested in a slide', () => {
    // One scope holds every rule and ends where a nested carousel starts
    expect(css).toContain(
      '@scope (.carousel.has-native-navigation) to (:scope .carousel)'
    )
    expect(css.match(/\.has-native-navigation/g)).toHaveLength(1)
  })

  it('lays out the rotated vertical glyphs ltr, so an rtl page does not mirror up into down', () => {
    const verticalButtons =
      css.match(
        /&\.is-vertical \.carousel__viewport::scroll-button\(\*\) \{([^}]*)\}/
      )?.[1] ?? ''
    expect(verticalButtons).toMatch(/direction:\s*ltr;/)
  })

  it('never centres a CSS button with a logical inset and translateX: only the inset flips in rtl', () => {
    const blocks = css.slice(css.indexOf('@scope')).match(/\{[^{}]*\}/g) ?? []
    expect(blocks).not.toHaveLength(0)
    expect(
      blocks.filter((block) => /translateX\(/.test(block) && /inset-inline/.test(block))
    ).toEqual([])
  })

  it('mirrors the centring translateX of the vertical JS buttons where dir is rtl', () => {
    // Their logical inset flips with the direction; the released ltr rule stays as it is
    const rtlRule =
      css.match(
        /\.carousel__next:where\(:dir\(rtl\)\),\s*\.carousel__prev:where\(:dir\(rtl\)\) \{([^}]*)\}/
      )?.[1] ?? ''
    expect(rtlRule).toMatch(/transform:\s*translateX\(-50%\);/)
  })
})
