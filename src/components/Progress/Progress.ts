import { defineComponent, h, PropType } from 'vue'

import { useCarouselContext } from '@/composables'
import { DEFAULT_CLASS_PREFIX } from '@/shared'
import { getCanonicalIndex } from '@/utils'

import { ProgressProps } from './Progress.types'

export const Progress = defineComponent({
  name: 'CarouselProgress',
  props: {
    carousel: {
      type: Object as PropType<ProgressProps['carousel']>,
    },
  },
  setup(props) {
    const getCarousel = useCarouselContext(props, 'progress')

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
        {
          class: [
            `${prefix}__progress`,
            {
              'is-vertical': carousel.isVertical,
              'is-btt': carousel.normalizedDir === 'btt',
            },
          ],
          'aria-hidden': 'true',
          dir: carousel.normalizedDir === 'rtl' ? 'rtl' : 'ltr',
        },
        h('div', {
          class: `${prefix}__progress-bar`,
          style: { '--vc-progress': current / total },
        })
      )
    }
  },
})
