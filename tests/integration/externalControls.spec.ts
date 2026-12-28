import { mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { defineComponent, h, nextTick, ref, shallowRef } from 'vue'

import { Carousel, CarouselExposed, Navigation, Pagination, Slide } from '@/index'

type CarouselInstance = InstanceType<typeof Carousel> & CarouselExposed

describe('External carousel controls', () => {
  it('updates navigation state, page count, and actions when retargeted', async () => {
    vi.useFakeTimers()
    const consoleMock = vi.spyOn(console, 'warn').mockImplementation(() => undefined)
    const firstChanged = vi.fn()
    const secondChanged = vi.fn()
    const selected = ref<'first' | 'second' | undefined>('first')
    const slides = (count: number) => () =>
      Array.from({ length: count }, (_, i) => h(Slide, { key: i }))
    const fixture = defineComponent({
      setup() {
        const first = shallowRef<CarouselInstance>()
        const second = shallowRef<CarouselInstance>()
        return () => {
          const carousel =
            selected.value === 'first'
              ? first.value
              : selected.value === 'second'
                ? second.value
                : undefined
          return h('div', [
            h(
              Carousel,
              { ref: first, 'onUpdate:modelValue': firstChanged },
              { default: slides(2) }
            ),
            h(
              Carousel,
              {
                ref: second,
                modelValue: 4,
                itemsToShow: 2,
                snapAlign: 'start',
                'onUpdate:modelValue': secondChanged,
              },
              { default: slides(5) }
            ),
            h(Navigation, { carousel }),
            h(Pagination, { carousel, paginateByItemsToShow: true }),
          ])
        }
      },
    })
    const wrapper = mount(fixture)

    try {
      await nextTick()
      const prev = wrapper.get<HTMLButtonElement>('.carousel__prev')
      const next = wrapper.get<HTMLButtonElement>('.carousel__next')
      expect(prev.element.disabled).toBe(true)
      expect(next.element.disabled).toBe(false)
      expect(wrapper.findAll('.carousel__pagination-button')).toHaveLength(2)
      expect(wrapper.get('.carousel__pagination-button').attributes('aria-pressed')).toBe(
        'true'
      )

      selected.value = 'second'
      await nextTick()
      const buttons = wrapper.findAll('.carousel__pagination-button')
      expect.soft(prev.element.disabled).toBe(false)
      expect.soft(next.element.disabled).toBe(true)
      expect.soft(buttons).toHaveLength(3)
      expect(buttons.at(-1)!.attributes('aria-pressed')).toBe('true')
      await prev.trigger('click')
      expect(secondChanged).toHaveBeenLastCalledWith(3)
      vi.runAllTimers()
      await nextTick()
      await buttons[0].trigger('click')
      expect(secondChanged).toHaveBeenLastCalledWith(0)
      expect(firstChanged).not.toHaveBeenCalled()

      selected.value = undefined
      await nextTick()
      expect(wrapper.find('.carousel__prev').exists()).toBe(false)
      expect(wrapper.find('.carousel__next').exists()).toBe(false)
      expect(wrapper.find('.carousel__pagination').exists()).toBe(false)
    } finally {
      wrapper.unmount()
      consoleMock.mockRestore()
      vi.useRealTimers()
    }
  })
})
