// @vitest-environment node
import { expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'

import { Autoplay, Carousel, Counter, Progress, Slide, Thumbnails } from '@/index'

it('renders every part on the server', async () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
  const parts = () => [h(Autoplay), h(Counter), h(Progress), h(Thumbnails)]
  const html = await renderToString(
    createSSRApp(() => [
      h(Carousel, null, {
        default: () => [h(Slide, { key: 0 }), h(Slide, { key: 1 })],
        addons: parts,
      }),
      [Autoplay, Counter, Progress, Thumbnails].map((part) =>
        h(part, { carousel: undefined })
      ),
    ])
  )

  expect(html).toContain('carousel__autoplay')
  expect(warn).not.toHaveBeenCalled()
})
