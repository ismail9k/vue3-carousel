import { defineComponent, h, PropType, SlotsType } from 'vue'

import { useCarouselContext } from '@/composables'
import { DEFAULT_CLASS_PREFIX } from '@/shared'
import { getCanonicalIndex } from '@/utils'

import { CounterProps } from './Counter.types'

export const Counter = defineComponent({
  name: 'CarouselCounter',
  props: {
    carousel: {
      type: Object as PropType<CounterProps['carousel']>,
    },
  },
  slots: Object as SlotsType<{
    default?: { current: number; total: number }
  }>,
  setup(props, { slots }) {
    const getCarousel = useCarouselContext(props, 'counter')

    return () => {
      const carousel = getCarousel()
      if (!carousel?.slidesCount) {
        return null
      }
      const prefix = carousel.config.classPrefix || DEFAULT_CLASS_PREFIX
      const total = carousel.slidesCount
      const current = getCanonicalIndex(carousel.currentSlide, total) + 1

      // The carousel's live region already announces the position
      return h(
        'div',
        { class: `${prefix}__counter`, 'aria-hidden': 'true' },
        slots.default?.({ current, total }) ?? `${current} / ${total}`
      )
    }
  },
})
