import { ComponentMountingOptions, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import { Counter, injectCarousel, InjectedCarousel } from '@/index'

const makeCarousel = (overrides = {}) =>
  reactive({
    config: {},
    currentSlide: 2,
    slidesCount: 10,
    ...overrides,
  }) as InjectedCarousel

const mountCounter = (
  carousel: InjectedCarousel,
  slots?: ComponentMountingOptions<typeof Counter>['slots']
) =>
  mount(Counter, {
    slots,
    global: { provide: { [injectCarousel as symbol]: carousel } },
  })

describe('Counter', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled()
    warn.mockReset()
  })

  it('shows the current slide counting from one', () => {
    const counter = mountCounter(makeCarousel()).get('.carousel__counter')
    expect(counter.text()).toBe('3 / 10')
    expect(counter.attributes('aria-hidden')).toBe('true')
  })

  it('stays in range during a loop', () => {
    expect(mountCounter(makeCarousel({ currentSlide: 10 })).text()).toBe('1 / 10')
  })

  it('passes current and total to the slot', () => {
    const wrapper = mountCounter(makeCarousel(), {
      default: ({ current, total }: { current: number; total: number }) =>
        h('b', `${current} of ${total}`),
    })
    expect(wrapper.get('.carousel__counter b').text()).toBe('3 of 10')
  })

  it.each([{ slidesCount: 0 }, { isLocked: true }, { isMarquee: true }])(
    'renders nothing with %o',
    async (state) => {
      const carousel = makeCarousel()
      const wrapper = mountCounter(carousel)
      expect(wrapper.find('.carousel__counter').exists()).toBe(true)

      Object.assign(carousel, state)
      await nextTick()
      expect(wrapper.find('.carousel__counter').exists()).toBe(false)
    }
  )

  it('uses the class prefix', () => {
    const wrapper = mountCounter(makeCarousel({ config: { classPrefix: 'vc' } }))
    expect(wrapper.classes()).toEqual(['vc__counter'])
  })
})
