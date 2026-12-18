import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, vi } from 'vitest'
import { h, nextTick, reactive, ref } from 'vue'

import {
  Carousel,
  I18N_DEFAULT_CONFIG,
  injectCarousel,
  InjectedCarousel,
  Pagination,
  Slide,
} from '@/index'

import RefCarousel from '../components/RefCarousel.vue'

describe('Navigation.ts', () => {
  const consoleMock = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  const makeCarouselInject = (): Partial<InjectedCarousel> => {
    const inject = reactive({
      config: {
        itemsToShow: 1,
        itemsToScroll: 1,
        i18n: {
          ...I18N_DEFAULT_CONFIG,
        },
      },
      normalizedDir: 'ltr',
      slidesCount: 3,
      currentSlide: 0,
      activeSlide: 0,
      minSlide: 0,
      maxSlide: 2,
      slides: [],
      nav: {
        // Very simplistic mock
        slideTo: (slide) => {
          inject.currentSlide = slide
          inject.activeSlide = slide
        },
      },
    })
    return inject
  }

  afterEach(() => {
    consoleMock.mockReset()
  })

  it('renders properly with a carousel', async () => {
    const inject = makeCarouselInject()
    const wrapper = await mount(Pagination, {
      global: { provide: { [injectCarousel]: inject } },
    })
    expect(consoleMock).not.toHaveBeenCalled()
    expect(wrapper.html()).toMatchSnapshot()

    expect(wrapper.findAll('.carousel__pagination-item').length).toBe(3)
    const buttons = wrapper.findAll('button')
    expect(wrapper.findAll('.carousel__pagination-button--active').length).toBe(1)
    expect(buttons[0].classes()).to.contain('carousel__pagination-button--active')

    await buttons[1].trigger('click')

    expect(inject.activeSlide).toBe(1)

    expect(wrapper.findAll('.carousel__pagination-button--active').length).toBe(1)
    expect(buttons[1].classes()).to.contain('carousel__pagination-button--active')

    await buttons[2].trigger('click')

    expect(inject.activeSlide).toBe(2)

    expect(wrapper.findAll('.carousel__pagination-button--active').length).toBe(1)
    expect(buttons[2].classes()).to.contain('carousel__pagination-button--active')

    await wrapper.setProps({ disableOnClick: true })

    await buttons[0].trigger('click')
    // Shouldn't have changed
    expect(inject.activeSlide).toBe(2)
    expect(buttons[0].attributes()).to.contain({ disabled: '' })
  })

  it('renders nothing while marquee is on', async () => {
    const inject = makeCarouselInject()
    inject.isMarquee = true
    const wrapper = await mount(Pagination, {
      global: { provide: { [injectCarousel]: inject } },
    })
    expect(consoleMock).not.toHaveBeenCalled()
    expect(wrapper.find('.carousel__pagination').exists()).toBe(false)

    inject.isMarquee = false
    await wrapper.vm.$nextTick()
    expect(wrapper.find('.carousel__pagination').exists()).toBe(true)
    expect(wrapper.findAll('.carousel__pagination-item').length).toBe(3)
  })

  it("doesn't render without a carousel", async () => {
    const wrapper = await mount(Pagination)

    expect(consoleMock).toHaveBeenCalledOnce()
    expect(wrapper.html()).toBe('')
  })

  it('renders nothing while the carousel is locked', async () => {
    const inject = makeCarouselInject()
    inject.isLocked = true
    const wrapper = await mount(Pagination, {
      global: { provide: { [injectCarousel]: inject } },
    })
    expect(wrapper.html()).toBe('')
    inject.isLocked = false
    await nextTick()
    expect(wrapper.find('.carousel__pagination').exists()).toBe(true)
  })

  it('renders with a carousel ref', async () => {
    const wrapper = await mount(RefCarousel, {})

    expect(consoleMock).not.toHaveBeenCalled()
    expect(wrapper.findAll('.carousel__pagination-item').length).toBe(5)
  })
})

describe('Pagination aria-controls', () => {
  it('updates the pagination target when a mounted slide ID changes', async () => {
    const slideId = ref('initial-slide-id')
    const wrapper = mount(Carousel, {
      slots: {
        default: () => [
          h(Slide, { key: 'first', id: slideId.value }),
          h(Slide, { key: 'second', id: 'second-slide' }),
        ],
        addons: () => h(Pagination),
      },
    })

    try {
      await nextTick()
      const slide = wrapper.get('#initial-slide-id').element
      const button = wrapper.get('.carousel__pagination-button')
      expect(button.attributes('aria-controls')).toBe('initial-slide-id')

      slideId.value = 'updated-slide-id'
      await nextTick()

      expect(wrapper.get('#updated-slide-id').element).toBe(slide)
      expect(button.attributes('aria-controls')).toBe('updated-slide-id')
    } finally {
      wrapper.unmount()
    }
  })

  it.each([
    {
      snapAlign: 'start',
      wrapAround: false,
      count: 9,
      itemsToShow: 3,
      targets: [0, 3, 8],
    },
    {
      snapAlign: 'center',
      wrapAround: false,
      count: 8,
      itemsToShow: 3,
      targets: [1, 4, 7],
    },
    { snapAlign: 'end', wrapAround: true, count: 8, itemsToShow: 3, targets: [2, 5, 0] },
    {
      snapAlign: 'end',
      wrapAround: true,
      count: 8,
      itemsToShow: 2.5,
      targets: [1, 4, 6, 1],
    },
    {
      snapAlign: 'end',
      wrapAround: false,
      count: 8,
      itemsToShow: 2.5,
      targets: [1, 4, 6, 7],
    },
  ] as const)(
    'references its navigation targets with $snapAlign alignment and $itemsToShow slides shown (wrapAround: $wrapAround)',
    async ({ snapAlign, wrapAround, count, itemsToShow, targets }) => {
      vi.useFakeTimers()
      const wrapper = mount(Carousel, {
        props: { itemsToShow, itemsToScroll: 3, snapAlign, wrapAround },
        slots: {
          default: () =>
            Array.from({ length: count }, (_, i) =>
              h(Slide, { key: i, id: `slide-${i}` })
            ),
          addons: () => h(Pagination, { paginateByItemsToShow: true }),
        },
      })
      try {
        await nextTick()
        const buttons = wrapper.findAll('.carousel__pagination-button')
        expect(buttons).toHaveLength(targets.length)
        for (const [page, target] of targets.entries()) {
          await buttons[page].trigger('click')
          if (itemsToShow === 2.5 && page === targets.length - 1) {
            expect(wrapper.emitted('slide-start')?.at(-1)?.[0]).toMatchObject({
              slidingToIndex: wrapAround ? 9 : 7,
            })
          }
          vi.advanceTimersByTime(300)
          await nextTick()
          const activeSlide = wrapper.get(
            '.carousel__slide--active:not(.carousel__slide--clone)'
          )
          expect(activeSlide.attributes('id')).toBe(`slide-${target}`)
          expect(buttons[page].attributes('aria-controls')).toBe(
            activeSlide.attributes('id')
          )
        }
      } finally {
        wrapper.unmount()
        vi.useRealTimers()
      }
    }
  )

  it('still references individual slides when page grouping is off', async () => {
    const wrapper = mount(Carousel, {
      props: { itemsToShow: 3 },
      slots: {
        default: () =>
          Array.from({ length: 4 }, (_, i) => h(Slide, { key: i, id: `slide-${i}` })),
        addons: () => h(Pagination),
      },
    })
    try {
      await nextTick()
      expect(
        wrapper
          .findAll('.carousel__pagination-button')
          .map((button) => button.attributes('aria-controls'))
      ).toEqual(['slide-0', 'slide-1', 'slide-2', 'slide-3'])
    } finally {
      wrapper.unmount()
    }
  })
})
