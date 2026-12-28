import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, reactive } from 'vue'

import { injectCarousel, InjectedCarousel, Progress } from '@/index'

const makeCarousel = (overrides = {}) =>
  reactive({
    config: {},
    currentSlide: 2,
    isVertical: false,
    normalizedDir: 'ltr',
    slidesCount: 10,
    ...overrides,
  }) as InjectedCarousel

const mountProgress = (carousel: InjectedCarousel) =>
  mount(Progress, { global: { provide: { [injectCarousel as symbol]: carousel } } })

const getValue = (wrapper: ReturnType<typeof mountProgress>) =>
  wrapper
    .get<HTMLElement>('.carousel__progress-bar')
    .element.style.getPropertyValue('--vc-progress')

describe('Progress', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled()
    warn.mockReset()
  })

  it('shows the current slide as a share of all slides', () => {
    const wrapper = mountProgress(makeCarousel())
    expect(getValue(wrapper)).toBe('0.3')
    expect(wrapper.attributes('aria-hidden')).toBe('true')
    expect(wrapper.attributes('dir')).toBe('ltr')
  })

  it('stays in range during a loop', () => {
    expect(getValue(mountProgress(makeCarousel({ currentSlide: 10 })))).toBe('0.1')
  })

  it.each([{ slidesCount: 0 }, { isLocked: true }, { isMarquee: true }])(
    'renders nothing with %o',
    async (state) => {
      const carousel = makeCarousel()
      const wrapper = mountProgress(carousel)
      expect(wrapper.find('.carousel__progress').exists()).toBe(true)

      Object.assign(carousel, state)
      await nextTick()
      expect(wrapper.find('.carousel__progress').exists()).toBe(false)
    }
  )

  it('uses the class prefix', () => {
    const wrapper = mountProgress(makeCarousel({ config: { classPrefix: 'vc' } }))
    expect(wrapper.classes()).toEqual(['vc__progress'])
    expect(wrapper.find('.vc__progress-bar').exists()).toBe(true)
  })

  it('marks vertical and right-to-left', () => {
    const rtl = mountProgress(makeCarousel({ normalizedDir: 'rtl' }))
    expect(rtl.attributes('dir')).toBe('rtl')

    const ttb = mountProgress(makeCarousel({ normalizedDir: 'ttb', isVertical: true }))
    expect(ttb.classes()).toEqual(['carousel__progress', 'is-vertical'])

    const btt = mountProgress(makeCarousel({ normalizedDir: 'btt', isVertical: true }))
    expect(btt.classes()).toEqual(['carousel__progress', 'is-vertical', 'is-btt'])
  })
})
