import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, shallowRef, VNode } from 'vue'

import { Carousel, CarouselExposed, Navigation, Pagination, Slide } from '@/index'

type CarouselInstance = InstanceType<typeof Carousel> & CarouselExposed

enableAutoUnmount(afterEach)

const slides = (count: number) => () =>
  Array.from({ length: count }, (_, i) => h(Slide, { key: i }, () => `Slide ${i + 1}`))

/** A carousel with controls beside it, connected through a template ref. */
const mountWithExternal = (
  controls: (carousel: CarouselInstance | undefined) => VNode[],
  count = 3
) =>
  mount(
    defineComponent({
      setup() {
        const carousel = shallowRef<CarouselInstance>()
        return () =>
          h('div', [
            h(Carousel, { ref: carousel }, { default: slides(count) }),
            ...controls(carousel.value),
          ])
      },
    })
  )

describe('carousel parts', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled()
    warn.mockReset()
    vi.useRealTimers()
  })

  it('does not warn for an external Navigation or Pagination on first render', async () => {
    const wrapper = mountWithExternal((carousel) => [
      h(Navigation, { carousel }),
      h(Pagination, { carousel }),
    ])
    await nextTick()

    expect(wrapper.find('.carousel__next').exists()).toBe(true)
    expect(wrapper.findAll('.carousel__pagination-button')).toHaveLength(3)
  })

  it('announces an in-range slide during a loop', async () => {
    const wrapper = mount(Carousel, {
      props: { modelValue: 2, wrapAround: true },
      slots: { default: slides(3) },
    })
    await nextTick()
    expect(wrapper.get('.carousel__liveregion').text()).toBe('Item 3 of 3')

    wrapper.vm.next()
    await nextTick()
    expect(wrapper.get('.carousel__liveregion').text()).toBe('Item 1 of 3')
  })
})
