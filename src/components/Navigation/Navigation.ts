import { defineComponent, h, inject, PropType } from 'vue'

import { DEFAULT_CLASS_PREFIX, injectCarousel, NormalizedDir } from '@/shared'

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
    const injectedCarousel = inject(injectCarousel, null)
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
      const carousel = props.carousel ?? injectedCarousel
      if (!carousel) {
        console.warn(
          '[vue3-carousel]: A carousel component must be provided for the navigation component to display'
        )
        return ''
      }
      if (carousel.isLocked) {
        return ''
      }
      if (carousel.isMarquee) {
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
