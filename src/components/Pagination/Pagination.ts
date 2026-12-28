import { defineComponent, h, inject, PropType, VNode } from 'vue'

import { DEFAULT_CLASS_PREFIX, injectCarousel } from '@/shared'
import {
  getNumberInRange,
  getSnapAlignOffset,
  i18nFormatter,
  mapNumberToRange,
} from '@/utils'

import { PaginationProps } from './Pagination.types'

export const Pagination = defineComponent<PaginationProps>({
  name: 'CarouselPagination',
  props: {
    disableOnClick: {
      type: Boolean,
    },
    paginateByItemsToShow: {
      type: Boolean,
    },
    carousel: {
      type: Object as PropType<PaginationProps['carousel']>,
    },
  },
  setup(props) {
    const injectedCarousel = inject(injectCarousel, null)

    return () => {
      const carousel = props.carousel ?? injectedCarousel
      if (!carousel) {
        console.warn(
          '[vue3-carousel]: A carousel component must be provided for the pagination component to display'
        )
        return ''
      }
      if (carousel.isMarquee) {
        return ''
      }
      if (carousel.isLocked) {
        return ''
      }
      const itemsToShow = Number(carousel.config.itemsToShow)
      const isPaginated = props.paginateByItemsToShow && itemsToShow > 1
      const offset = getSnapAlignOffset({
        align: carousel.config.snapAlign,
        itemsToShow,
      })
      const currentPage = Math.ceil((carousel.activeSlide - offset) / itemsToShow)
      const pageCount = Math.ceil(carousel.slidesCount / itemsToShow)

      // Without wrapAround the last step lands on the last slide, which can give a
      // page past the end; clamp it there instead of wrapping to the first page.
      const isActive = (slide: number): boolean =>
        (carousel.config.wrapAround ? mapNumberToRange : getNumberInRange)(
          isPaginated
            ? {
                val: currentPage,
                max: pageCount - 1,
                min: 0,
              }
            : {
                val: carousel.activeSlide,
                max: carousel.maxSlide,
                min: carousel.minSlide,
              }
        ) === slide

      // Without wrapAround the last page targets the last slide, where next() also
      // lands, so the Navigation button disables there too.
      const getPageTarget = (slide: number): number => {
        if (!isPaginated) {
          return slide
        }
        const index = Math.floor(slide * itemsToShow + offset)
        const reachesEnd =
          !carousel.config.wrapAround &&
          itemsToShow <= carousel.slidesCount &&
          index - offset >= carousel.slidesCount - itemsToShow
        return reachesEnd ? carousel.maxSlide : index
      }

      const prefix = carousel.config.classPrefix || DEFAULT_CLASS_PREFIX
      const children: Array<VNode> = []

      for (
        let slide = isPaginated ? 0 : carousel.minSlide;
        slide <= (isPaginated ? pageCount - 1 : carousel.maxSlide);
        slide++
      ) {
        const buttonLabel = i18nFormatter(
          carousel.config.i18n[
            isPaginated ? 'ariaNavigateToPage' : 'ariaNavigateToSlide'
          ],
          {
            slideNumber: slide + 1,
          }
        )
        const active = isActive(slide)
        const target = getPageTarget(slide)
        // Use the real slide ID even when navigation steps through a clone.
        const targetIndex = (
          carousel.config.wrapAround ? mapNumberToRange : getNumberInRange
        )({
          val: target,
          min: carousel.minSlide,
          max: carousel.maxSlide,
        })
        const button = h('button', {
          type: 'button',
          class: {
            [`${prefix}__pagination-button`]: true,
            [`${prefix}__pagination-button--active`]: active,
          },
          'aria-label': buttonLabel,
          'aria-pressed': active,
          'aria-controls': carousel.slides[targetIndex]?.exposed?.id,
          title: buttonLabel,
          disabled: props.disableOnClick,
          onClick: () => carousel.nav.slideTo(target),
        })
        const item = h('li', { class: `${prefix}__pagination-item`, key: slide }, button)
        children.push(item)
      }

      return h('ol', { class: `${prefix}__pagination` }, children)
    }
  },
})
