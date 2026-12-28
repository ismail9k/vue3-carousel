import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick, reactive } from 'vue'

import {
  I18N_DEFAULT_CONFIG,
  injectCarousel,
  InjectedCarousel,
  Thumbnails,
} from '@/index'

const slideTo = vi.fn()

const makeCarousel = (overrides = {}) =>
  reactive({
    activeSlide: 0,
    config: { i18n: I18N_DEFAULT_CONFIG },
    isVertical: false,
    nav: { slideTo },
    normalizedDir: 'ltr',
    slides: [],
    slidesCount: 3,
    ...overrides,
  }) as unknown as InjectedCarousel

const mountThumbnails = (carousel: InjectedCarousel) =>
  mount(Thumbnails, {
    slots: {
      default: ({ index, isActive }: { index: number; isActive: boolean }) =>
        h('i', `${index}${isActive ? ' active' : ''}`),
    },
    global: { provide: { [injectCarousel as symbol]: carousel } },
  })

const getCurrent = (wrapper: ReturnType<typeof mountThumbnails>) =>
  wrapper.findAll('button').map((button) => button.attributes('aria-current'))

describe('Thumbnails', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  afterEach(() => {
    expect(warn).not.toHaveBeenCalled()
    warn.mockReset()
    slideTo.mockReset()
  })

  it('renders one labelled button per slide with slot content', () => {
    const buttons = mountThumbnails(makeCarousel()).findAll('button')

    expect(buttons.map((button) => button.attributes('aria-label'))).toEqual([
      'Navigate to slide 1',
      'Navigate to slide 2',
      'Navigate to slide 3',
    ])
    expect(buttons.map((button) => button.text())).toEqual(['0 active', '1', '2'])
    expect(buttons[0].attributes('type')).toBe('button')
  })

  it('shows slide numbers without a slot', () => {
    const wrapper = mount(Thumbnails, {
      global: { provide: { [injectCarousel as symbol]: makeCarousel() } },
    })
    expect(wrapper.findAll('button').map((button) => button.text())).toEqual([
      '1',
      '2',
      '3',
    ])
  })

  it('marks only the active thumbnail', async () => {
    const carousel = makeCarousel()
    const wrapper = mountThumbnails(carousel)
    expect(getCurrent(wrapper)).toEqual(['true', undefined, undefined])

    carousel.activeSlide = 1
    await nextTick()
    expect(getCurrent(wrapper)).toEqual([undefined, 'true', undefined])
    expect(wrapper.findAll('.carousel__thumbnails-button--active')).toHaveLength(1)
  })

  it('goes to the clicked slide', async () => {
    const wrapper = mountThumbnails(makeCarousel())
    await wrapper.findAll('button')[2].trigger('click')
    expect(slideTo.mock.calls).toEqual([[2]])
  })

  it('keeps the right thumbnail active during a loop', () => {
    const wrapper = mountThumbnails(makeCarousel({ activeSlide: 3 }))
    expect(getCurrent(wrapper)).toEqual(['true', undefined, undefined])
  })

  it.each([
    { isVertical: false, property: 'scrollLeft' },
    { isVertical: true, property: 'scrollTop' },
  ] as const)(
    'scrolls the list, not the page (vertical: $isVertical)',
    async ({ isVertical, property }) => {
      const scrollIntoView = vi.fn()
      Element.prototype.scrollIntoView = scrollIntoView
      const carousel = makeCarousel({ isVertical })
      const wrapper = mountThumbnails(carousel)
      const list = wrapper.get('ol').element
      list.getBoundingClientRect = () => new DOMRect(0, 0, 200, 200)
      wrapper.findAll('button')[1].element.getBoundingClientRect = () =>
        new DOMRect(160, 160, 80, 80)
      list[property] = 30

      carousel.activeSlide = 1
      await nextTick()

      expect(list[property]).toBe(130)
      expect(list[isVertical ? 'scrollLeft' : 'scrollTop']).toBe(0)
      expect(scrollIntoView).not.toHaveBeenCalled()
      Reflect.deleteProperty(Element.prototype, 'scrollIntoView')
    }
  )

  it('shows the current thumbnail when the list first appears', async () => {
    const rect = vi
      .spyOn(Element.prototype, 'getBoundingClientRect')
      .mockImplementation(function (this: Element) {
        return this.getAttribute('aria-current')
          ? new DOMRect(400, 0, 80, 80)
          : new DOMRect(0, 0, 200, 80)
      })
    const carousel = makeCarousel({ activeSlide: 2 })
    const wrapper = mountThumbnails(carousel)
    await nextTick()
    expect(wrapper.get('ol').element.scrollLeft).toBe(340)

    // A locked carousel removes the list, so unlocking renders a new one
    Object.assign(carousel, { isLocked: true })
    await nextTick()
    Object.assign(carousel, { isLocked: false })
    await nextTick()
    await nextTick()
    expect(wrapper.get('ol').element.scrollLeft).toBe(340)
    rect.mockRestore()
  })

  it.each([{ slidesCount: 0 }, { isLocked: true }, { isMarquee: true }])(
    'renders nothing with %o',
    async (state) => {
      const carousel = makeCarousel()
      const wrapper = mountThumbnails(carousel)
      expect(wrapper.find('.carousel__thumbnails').exists()).toBe(true)

      Object.assign(carousel, state)
      await nextTick()
      expect(wrapper.find('.carousel__thumbnails').exists()).toBe(false)
    }
  )

  it('uses the class prefix and marks the direction', () => {
    const wrapper = mountThumbnails(
      makeCarousel({
        config: { classPrefix: 'vc', i18n: I18N_DEFAULT_CONFIG },
        isVertical: true,
        normalizedDir: 'btt',
      })
    )
    expect(wrapper.classes()).toEqual(['vc__thumbnails', 'is-vertical', 'is-btt'])
    expect(wrapper.findAll('.vc__thumbnails-item > .vc__thumbnails-button')).toHaveLength(
      3
    )

    const rtl = mountThumbnails(makeCarousel({ normalizedDir: 'rtl' }))
    expect(rtl.attributes('dir')).toBe('rtl')
  })
})
