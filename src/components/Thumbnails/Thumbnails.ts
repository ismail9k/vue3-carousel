import { computed, defineComponent, h, PropType, ref, SlotsType, watch } from 'vue'

import { useCarouselContext } from '@/composables'
import { DEFAULT_CLASS_PREFIX } from '@/shared'
import { getCanonicalIndex, i18nFormatter } from '@/utils'

import { ThumbnailsProps } from './Thumbnails.types'

export const Thumbnails = defineComponent({
  name: 'CarouselThumbnails',
  props: {
    carousel: {
      type: Object as PropType<ThumbnailsProps['carousel']>,
    },
  },
  slots: Object as SlotsType<{
    default: { index: number; isActive: boolean }
  }>,
  setup(props, { slots }) {
    const getCarousel = useCarouselContext(props, 'thumbnails')
    const list = ref<HTMLElement | null>(null)

    const activeIndex = computed(() => {
      const carousel = getCarousel()
      return carousel ? getCanonicalIndex(carousel.activeSlide, carousel.slidesCount) : -1
    })

    // Scrolls only the list: scrollIntoView would also scroll the page.
    // Watching the list too covers its first render and its return after unlocking.
    watch(
      [activeIndex, list],
      ([index]) => {
        const button = list.value?.children[index]?.firstElementChild
        if (!list.value || !button) {
          return
        }
        const listRect = list.value.getBoundingClientRect()
        const rect = button.getBoundingClientRect()
        if (getCarousel()?.isVertical) {
          list.value.scrollTop +=
            rect.top + rect.height / 2 - (listRect.top + listRect.height / 2)
        } else {
          list.value.scrollLeft +=
            rect.left + rect.width / 2 - (listRect.left + listRect.width / 2)
        }
      },
      { flush: 'post' }
    )

    return () => {
      const carousel = getCarousel()
      if (!carousel?.slidesCount) {
        return null
      }
      const prefix = carousel.config.classPrefix || DEFAULT_CLASS_PREFIX

      return h(
        'ol',
        {
          ref: list,
          class: [
            `${prefix}__thumbnails`,
            {
              'is-vertical': carousel.isVertical,
              'is-btt': carousel.normalizedDir === 'btt',
            },
          ],
          dir: carousel.normalizedDir === 'rtl' ? 'rtl' : 'ltr',
        },
        Array.from({ length: carousel.slidesCount }, (_, index) => {
          const isActive = index === activeIndex.value
          const label = i18nFormatter(carousel.config.i18n['ariaNavigateToSlide'], {
            slideNumber: index + 1,
          })
          return h(
            'li',
            { class: `${prefix}__thumbnails-item`, key: index },
            h(
              'button',
              {
                type: 'button',
                class: [
                  `${prefix}__thumbnails-button`,
                  { [`${prefix}__thumbnails-button--active`]: isActive },
                ],
                'aria-label': label,
                'aria-controls': carousel.slides[index]?.exposed?.id,
                'aria-current': isActive ? 'true' : undefined,
                title: label,
                onClick: () => carousel.nav.slideTo(index),
              },
              slots.default?.({ index, isActive }) ?? `${index + 1}`
            )
          )
        })
      )
    }
  },
})
