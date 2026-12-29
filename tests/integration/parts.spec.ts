import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref, shallowRef, VNode } from 'vue'

import {
  Autoplay,
  Carousel,
  CarouselExposed,
  Counter,
  Navigation,
  Pagination,
  Progress,
  Slide,
  Thumbnails,
} from '@/index'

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
  it('follows a real carousel inside addons and through the carousel prop', async () => {
    const inside = mount(Carousel, {
      slots: { default: slides(4), addons: () => [h(Counter), h(Progress)] },
    })
    const outside = mountWithExternal(
      (carousel) => [h(Counter, { carousel }), h(Progress, { carousel })],
      4
    )
    await nextTick()

    inside.vm.next()
    outside.getComponent(Carousel).vm.$.exposed!.next()
    await nextTick()

    for (const wrapper of [inside, outside]) {
      expect(wrapper.get('.carousel__counter').text()).toBe('2 / 4')
      expect(wrapper.get('.carousel__progress-bar').attributes('style')).toContain(
        '--vc-progress: 0.5'
      )
    }
  })

  it('appears once slides arrive after mount', async () => {
    const count = ref(0)
    const wrapper = mount(Carousel, {
      slots: {
        default: () => slides(count.value)(),
        addons: () => [h(Counter, { class: 'custom' }), h(Progress, { class: 'custom' })],
      },
    })
    await nextTick()
    expect(wrapper.find('.custom').exists()).toBe(false)

    count.value = 3
    await nextTick()
    await nextTick()
    expect(wrapper.get('.carousel__counter.custom').text()).toBe('1 / 3')
    expect(wrapper.find('.carousel__progress.custom').exists()).toBe(true)
  })
  it('drives a real carousel through the carousel prop', async () => {
    const wrapper = mountWithExternal((carousel) => [h(Thumbnails, { carousel })])
    await nextTick()
    const buttons = wrapper.findAll('.carousel__thumbnails-button')
    expect(buttons).toHaveLength(3)

    await buttons[2].trigger('click')
    expect(buttons[2].attributes('aria-current')).toBe('true')
    expect(wrapper.get('.carousel__liveregion').text()).toBe('Item 3 of 3')
    expect(buttons[2].attributes('aria-controls')).toBe(
      wrapper.findAll('.carousel__slide')[2].attributes('id')
    )
  })

  it.each([
    { props: { dir: 'rtl' }, classes: [] },
    { props: { dir: 'ttb', height: 200 }, classes: ['is-vertical'] },
    { props: { dir: 'btt', height: 200 }, classes: ['is-vertical', 'is-btt'] },
    { props: { nativeCss: true }, classes: [] },
  ] as const)('works in a real carousel with $props', async ({ props, classes }) => {
    const wrapper = mount(Carousel, {
      props,
      slots: {
        default: slides(4),
        addons: () => [h(Autoplay), h(Counter), h(Progress), h(Thumbnails)],
      },
    })
    await nextTick()
    await wrapper.findAll('.carousel__thumbnails-button')[1].trigger('click')

    expect(wrapper.get('.carousel__counter').text()).toBe('2 / 4')
    expect(wrapper.get('.carousel__progress-bar').attributes('style')).toContain('0.5')
    expect(wrapper.find('.carousel__autoplay').exists()).toBe(true)
    expect(wrapper.get('.carousel__thumbnails').attributes('dir')).toBe(
      'dir' in props && props.dir === 'rtl' ? 'rtl' : 'ltr'
    )
    for (const part of ['progress', 'thumbnails']) {
      expect(wrapper.get(`.carousel__${part}`).classes()).toEqual([
        `carousel__${part}`,
        ...classes,
      ])
    }
  })

  it.each([
    { effect: 'marquee', props: { marquee: true } },
    { effect: 'locked', props: { disableWhenSlidesFit: true, itemsToShow: 4 } },
  ] as const)('renders no part in a real $effect carousel', async ({ props }) => {
    const wrapper = mount(Carousel, {
      props,
      slots: {
        default: slides(4),
        addons: () => [h(Autoplay), h(Counter), h(Progress), h(Thumbnails)],
      },
    })
    await nextTick()

    for (const part of ['autoplay', 'counter', 'progress', 'thumbnails']) {
      expect(wrapper.find(`.carousel__${part}`).exists()).toBe(false)
    }
  })
})
