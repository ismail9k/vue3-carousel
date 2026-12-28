import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, PropType, reactive } from 'vue'

import { injectCarousel, InjectedCarousel } from '@/index'

import { useCarouselContext } from './useCarouselContext'

const makeCarousel = (name: string) =>
  reactive({ name, isLocked: false, isMarquee: false }) as unknown as InjectedCarousel

const Host = defineComponent({
  props: { carousel: { type: Object as PropType<InjectedCarousel> } },
  setup(props) {
    const getCarousel = useCarouselContext(props, 'host')
    return () => {
      const carousel = getCarousel() as unknown as { name: string } | null
      return h('p', carousel ? carousel.name : 'none')
    }
  },
})

describe('useCarouselContext', () => {
  const warn = vi.spyOn(console, 'warn').mockImplementation(() => undefined)

  afterEach(() => {
    warn.mockReset()
  })

  it('warns when there is no context and no prop', async () => {
    const wrapper = mount(Host)
    await wrapper.vm.$forceUpdate()
    await nextTick()

    expect(wrapper.text()).toBe('none')
    expect(warn.mock.calls).toEqual([
      [
        '[vue3-carousel]: A carousel component must be provided for the host component to display',
      ],
    ])
  })

  it('stays silent when the prop is passed but undefined', () => {
    const wrapper = mount(Host, { props: { carousel: undefined } })

    expect(wrapper.text()).toBe('none')
    expect(warn).not.toHaveBeenCalled()
  })

  it('prefers the prop over the injected carousel', async () => {
    const wrapper = mount(Host, {
      props: { carousel: makeCarousel('prop') },
      global: { provide: { [injectCarousel as symbol]: makeCarousel('injected') } },
    })
    expect(wrapper.text()).toBe('prop')

    await wrapper.setProps({ carousel: undefined })
    expect(wrapper.text()).toBe('injected')
  })

  it.each(['isLocked', 'isMarquee'] as const)('returns null while %s', async (state) => {
    const carousel = makeCarousel('injected')
    const wrapper = mount(Host, {
      global: { provide: { [injectCarousel as symbol]: carousel } },
    })
    expect(wrapper.text()).toBe('injected')

    Object.assign(carousel, { [state]: true })
    await nextTick()
    expect(wrapper.text()).toBe('none')
  })
})
