import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref, shallowRef } from 'vue'

import { Autoplay, Carousel, CarouselExposed, Slide } from '@/index'

type CarouselInstance = InstanceType<typeof Carousel> & CarouselExposed

enableAutoUnmount(afterEach)

const slides = (count: number) =>
  Array.from({ length: count }, (_, i) =>
    h(Slide, { key: i }, () => h('a', { href: '#' }, `Slide ${i + 1}`))
  )

const mountAutoplay = async (
  props: Record<string, unknown> = {},
  autoplayProps: Record<string, unknown> = {},
  autoplaySlots = {}
) => {
  const wrapper = mount(Carousel, {
    attachTo: document.body,
    props: { transition: 300, ...props },
    slots: {
      default: () => slides(3),
      addons: () => h(Autoplay, { delay: 1000, ...autoplayProps }, autoplaySlots),
    },
  })
  await nextTick()
  return wrapper
}

type Wrapper = Awaited<ReturnType<typeof mountAutoplay>>

const advance = (ms: number) => vi.advanceTimersByTimeAsync(ms)
const getSlide = (wrapper: Wrapper) => wrapper.vm.data.currentSlide
const getButton = (wrapper: Wrapper) => wrapper.get('.carousel__autoplay')

const pointer = async (el: Element, type: string, pointerType = 'mouse') => {
  el.dispatchEvent(Object.assign(new Event(type), { pointerType }))
  await nextTick()
}

const stubReducedMotion = () =>
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: true }))
  )

describe('Autoplay part', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  const hiddenPage = vi.spyOn(document, 'hidden', 'get').mockReturnValue(false)

  beforeEach(() => {
    vi.useFakeTimers()
    warn.mockReset()
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  it('advances every delay', async () => {
    const wrapper = await mountAutoplay()
    await advance(999)
    expect(getSlide(wrapper)).toBe(0)
    await advance(1)
    expect(getSlide(wrapper)).toBe(1)
    await advance(1000)
    expect(getSlide(wrapper)).toBe(2)
    expect(warn).not.toHaveBeenCalled()
  })

  it('restarts the full delay after any slide change', async () => {
    const wrapper = await mountAutoplay()
    await advance(900)
    wrapper.vm.next()
    await advance(999)
    expect(getSlide(wrapper)).toBe(1)
    await advance(1)
    expect(getSlide(wrapper)).toBe(2)
  })

  describe('holding', () => {
    const cases = {
      hover: {
        hold: (wrapper: Wrapper) => pointer(wrapper.element, 'pointerenter'),
        release: (wrapper: Wrapper) => pointer(wrapper.element, 'pointerleave'),
      },
      'keyboard focus': {
        hold: async (wrapper: Wrapper) => {
          wrapper.get('a').element.focus()
          await nextTick()
        },
        release: async (wrapper: Wrapper) => {
          wrapper.get('a').element.blur()
          await nextTick()
        },
      },
      'a hidden page': {
        hold: async () => {
          hiddenPage.mockReturnValue(true)
          document.dispatchEvent(new Event('visibilitychange'))
          await nextTick()
        },
        release: async () => {
          hiddenPage.mockReturnValue(false)
          document.dispatchEvent(new Event('visibilitychange'))
          await nextTick()
        },
      },
      'a pressed mouse button': {
        hold: (wrapper: Wrapper) => pointer(wrapper.element, 'mousedown'),
        release: () => pointer(document.body.parentElement!, 'mouseup'),
      },
      'a finger': {
        hold: (wrapper: Wrapper) => pointer(wrapper.element, 'touchstart'),
        release: () => pointer(document.body.parentElement!, 'touchend'),
      },
      'a link dragged without a mouseup': {
        hold: (wrapper: Wrapper) => pointer(wrapper.element, 'mousedown'),
        release: () => pointer(document.body.parentElement!, 'dragend'),
      },
    }

    it.each(Object.entries(cases))(
      'holds on %s, without changing the button',
      async (_, { hold, release }) => {
        const wrapper = await mountAutoplay()
        await advance(900)

        await hold(wrapper)
        expect(getButton(wrapper).classes()).toContain('carousel__autoplay--holding')
        expect(getButton(wrapper).classes()).toContain('carousel__autoplay--playing')
        expect(getButton(wrapper).attributes('aria-label')).toBe('Pause automatic slides')
        await advance(5000)
        expect(getSlide(wrapper)).toBe(0)

        await release(wrapper)
        expect(getButton(wrapper).classes()).not.toContain('carousel__autoplay--holding')
        await advance(999)
        expect(getSlide(wrapper)).toBe(0)
        await advance(1)
        expect(getSlide(wrapper)).toBe(1)
      }
    )

    it('ignores the hover a tap leaves behind', async () => {
      const wrapper = await mountAutoplay()
      await pointer(wrapper.element, 'pointerenter', 'touch')
      await advance(1000)
      expect(getSlide(wrapper)).toBe(1)
    })
  })

  it('pressing Play works while hovered, until the pointer leaves', async () => {
    const wrapper = await mountAutoplay({ wrapAround: true })
    await pointer(wrapper.element, 'pointerenter')
    await getButton(wrapper).trigger('click')
    await getButton(wrapper).trigger('click')
    await advance(1000)
    expect(getSlide(wrapper)).toBe(1)

    await pointer(wrapper.element, 'pointerleave')
    await pointer(wrapper.element, 'pointerenter')
    await advance(3000)
    expect(getSlide(wrapper)).toBe(1)
  })

  it('pressing Play keeps working while focus moves inside the carousel', async () => {
    const wrapper = await mountAutoplay({ wrapAround: true })
    const button = getButton(wrapper)
    ;(button.element as HTMLElement).focus()
    await button.trigger('click')
    await button.trigger('click')

    // Browsers run microtasks between these two events
    const link = wrapper.get('a').element
    button.element.dispatchEvent(
      new FocusEvent('focusout', { bubbles: true, relatedTarget: link })
    )
    await nextTick()
    await advance(1000)
    expect(getSlide(wrapper)).toBe(1)
  })

  it('toggles label, class and slot values', async () => {
    const wrapper = await mountAutoplay(
      {},
      {},
      {
        default: ({ isPlaying }: { isPlaying: boolean }) =>
          isPlaying ? 'playing' : 'paused',
      }
    )
    const button = getButton(wrapper)
    expect(button.text()).toBe('playing')
    expect(button.attributes('style')).toContain('--vc-autoplay-delay: 1000ms')

    await button.trigger('click')
    expect(button.text()).toBe('paused')
    expect(button.attributes('aria-label')).toBe('Play automatic slides')
    expect(button.attributes('title')).toBe('Play automatic slides')
    expect(button.classes()).toEqual(['carousel__autoplay'])
    await advance(5000)
    expect(getSlide(wrapper)).toBe(0)
  })

  it('shows a pause icon while playing and a play icon while paused', async () => {
    const wrapper = await mountAutoplay()
    expect(wrapper.get('.carousel__autoplay title').text()).toBe('Pause')
    await getButton(wrapper).trigger('click')
    expect(wrapper.get('.carousel__autoplay title').text()).toBe('Play')
  })

  it('starts paused under reduced motion and can still be started', async () => {
    stubReducedMotion()
    const wrapper = await mountAutoplay()
    expect(getButton(wrapper).attributes('aria-label')).toBe('Play automatic slides')
    await advance(3000)
    expect(getSlide(wrapper)).toBe(0)

    await getButton(wrapper).trigger('click')
    await advance(1000)
    expect(getSlide(wrapper)).toBe(1)
  })

  it('pauses at the last slide, and Play starts again from the first', async () => {
    const wrapper = await mountAutoplay()
    await advance(2000)
    expect(getSlide(wrapper)).toBe(2)
    expect(getButton(wrapper).attributes('aria-label')).toBe('Play automatic slides')

    // Even while the last transition is still running
    await getButton(wrapper).trigger('click')
    expect(getSlide(wrapper)).toBe(0)
    expect(getButton(wrapper).attributes('aria-label')).toBe('Pause automatic slides')
    await advance(1000)
    expect(getSlide(wrapper)).toBe(1)
  })

  it('pauses after one delay when it starts on the last slide', async () => {
    const wrapper = await mountAutoplay({ modelValue: 2 })
    expect(getButton(wrapper).attributes('aria-label')).toBe('Pause automatic slides')
    await advance(1000)
    expect(getButton(wrapper).attributes('aria-label')).toBe('Play automatic slides')
  })

  it('loops with wrapAround at an even pace', async () => {
    const wrapper = await mountAutoplay({ wrapAround: true })
    await advance(3300)
    expect(getSlide(wrapper)).toBe(0)
    await advance(699)
    expect(getSlide(wrapper)).toBe(0)
    await advance(1)
    expect(getSlide(wrapper)).toBe(1)
  })

  it('warns and stays idle when the autoplay prop is set', async () => {
    const wrapper = await mountAutoplay({ autoplay: 400 })
    expect(warn.mock.calls).toEqual([
      [
        `[vue3-carousel]: The Autoplay component is ignored because the carousel's "autoplay" prop is set. Use one of them.`,
      ],
    ])
    expect(wrapper.find('.carousel__autoplay').exists()).toBe(false)
    await advance(400)
    expect(getSlide(wrapper)).toBe(1)
    expect(wrapper.get('.carousel__liveregion').text()).toBe('Item 2 of 3')
  })

  it('quiets announcements only while running', async () => {
    const wrapper = await mountAutoplay()
    const region = wrapper.get('.carousel__liveregion')
    await advance(1000)
    expect(region.text()).toBe('')
    await getButton(wrapper).trigger('click')
    expect(region.text()).toBe('Item 2 of 3')
  })

  it('stops on unmount', async () => {
    const show = ref(true)
    const wrapper = mount(Carousel, {
      slots: {
        default: () => slides(3),
        addons: () => (show.value ? h(Autoplay, { delay: 1000 }) : []),
      },
    })
    await nextTick()
    expect(wrapper.get('.carousel__liveregion').text()).toBe('')
    const running = vi.getTimerCount()

    show.value = false
    await nextTick()
    expect(vi.getTimerCount()).toBe(running - 1)
    await nextTick()
    expect(wrapper.get('.carousel__liveregion').text()).toBe('Item 1 of 3')
    await advance(3000)
    expect(getSlide(wrapper)).toBe(0)
  })

  it.each([0, -1, NaN])('warns and never ticks for a delay of %d', async (delay) => {
    const wrapper = await mountAutoplay({}, { delay })
    expect(warn).toHaveBeenCalledWith(
      `[vue3-carousel]: Invalid delay "${delay}". It must be greater than 0.`
    )
    await advance(3000)
    expect(getSlide(wrapper)).toBe(0)
  })

  it('keeps advancing when delay is shorter than the transition', async () => {
    const wrapper = await mountAutoplay({}, { delay: 100 })
    await advance(1000)
    expect(getSlide(wrapper)).toBe(2)
  })

  it('renders nothing and stops while the carousel is locked', async () => {
    const wrapper = await mountAutoplay({ disableWhenSlidesFit: true })
    expect(wrapper.find('.carousel__autoplay').exists()).toBe(true)
    await wrapper.setProps({ itemsToShow: 3 })
    await nextTick()
    expect(wrapper.find('.carousel__autoplay').exists()).toBe(false)
    await advance(3000)
    expect(getSlide(wrapper)).toBe(0)
  })

  it('moves only the new carousel after the prop is switched', async () => {
    const selected = ref<'first' | 'second'>('first')
    const firstChanged = vi.fn()
    const secondChanged = vi.fn()
    const wrapper = mount(
      defineComponent({
        setup() {
          const first = shallowRef<CarouselInstance>()
          const second = shallowRef<CarouselInstance>()
          return () => [
            h(
              Carousel,
              { ref: first, 'onUpdate:modelValue': firstChanged },
              { default: () => slides(3) }
            ),
            h(
              Carousel,
              { ref: second, 'onUpdate:modelValue': secondChanged },
              { default: () => slides(3) }
            ),
            h(Autoplay, {
              delay: 1000,
              carousel: selected.value === 'first' ? first.value : second.value,
            }),
          ]
        },
      })
    )
    await nextTick()
    await advance(1000)
    expect(firstChanged.mock.calls).toEqual([[1]])

    selected.value = 'second'
    await nextTick()
    await nextTick()
    const regions = wrapper.findAll('.carousel__liveregion')
    expect(regions.map((region) => region.text())).toEqual(['Item 2 of 3', ''])
    await advance(1000)
    expect(secondChanged.mock.calls).toEqual([[1]])
    expect(firstChanged).toHaveBeenCalledOnce()
    expect(warn).not.toHaveBeenCalled()
  })

  it('is still playing when slides arrive after mount', async () => {
    const count = ref(0)
    const wrapper = mount(Carousel, {
      slots: {
        default: () => slides(count.value),
        addons: () => h(Autoplay, { delay: 1000 }),
      },
    })
    await advance(3000)
    count.value = 3
    await nextTick()
    await advance(1000)
    expect(wrapper.get('.carousel__autoplay').classes()).toContain(
      'carousel__autoplay--playing'
    )
    expect(getSlide(wrapper)).toBe(1)
  })
})
