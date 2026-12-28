import { defineComponent, h, PropType } from 'vue'

import { useCarouselContext } from '@/composables'
import { DEFAULT_CLASS_PREFIX, NormalizedDir } from '@/shared'

import { Icon, IconNameValue } from '../Icon'

import { NavigationProps } from './Navigation.types'

export const Navigation = defineComponent<NavigationProps>({
  name: 'CarouselNavigation',
  inheritAttrs: false,
  props: {
    carousel: {
      type: Object as PropType<NavigationProps['carousel']>,
    },
  },
  setup(props, { slots, attrs }) {
    const getCarousel = useCarouselContext(props, 'navigation')
    const { next: slotNext, prev: slotPrev } = slots

    const getPrevIcon = (dir: NormalizedDir) => {
      const directionIcons: Record<NormalizedDir, IconNameValue> = {
        btt: 'arrowDown',
        ltr: 'arrowLeft',
        rtl: 'arrowRight',
        ttb: 'arrowUp',
      }

      return directionIcons[dir]
    }
    const getNextIcon = (dir: NormalizedDir) => {
      const directionIcons: Record<NormalizedDir, IconNameValue> = {
        btt: 'arrowUp',
        ltr: 'arrowRight',
        rtl: 'arrowLeft',
        ttb: 'arrowDown',
      }

      return directionIcons[dir]
    }

    return () => {
      const carousel = getCarousel()
      if (!carousel) {
        return ''
      }
      const { i18n, wrapAround } = carousel.config
      const prevDisabled = !wrapAround && carousel.currentSlide <= carousel.minSlide
      const nextDisabled = !wrapAround && carousel.currentSlide >= carousel.maxSlide
      const prefix = carousel.config.classPrefix || DEFAULT_CLASS_PREFIX
      const prevButton = h(
        'button',
        {
          type: 'button',
          disabled: prevDisabled,
          'aria-label': i18n['ariaPreviousSlide'],
          title: i18n['ariaPreviousSlide'],
          onClick: () => carousel.nav.prev(),
          ...attrs,
          class: [
            `${prefix}__prev`,
            { [`${prefix}__prev--disabled`]: prevDisabled },
            attrs.class,
          ],
        },
        slotPrev?.() || h(Icon, { name: getPrevIcon(carousel.normalizedDir), carousel })
      )
      const nextButton = h(
        'button',
        {
          type: 'button',
          disabled: nextDisabled,
          'aria-label': i18n['ariaNextSlide'],
          title: i18n['ariaNextSlide'],
          onClick: () => carousel.nav.next(),
          ...attrs,
          class: [
            `${prefix}__next`,
            { [`${prefix}__next--disabled`]: nextDisabled },
            attrs.class,
          ],
        },
        slotNext?.() || h(Icon, { name: getNextIcon(carousel.normalizedDir), carousel })
      )

      return [prevButton, nextButton]
    }
  },
})
