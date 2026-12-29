import { getCurrentInstance, inject } from 'vue'

import { injectCarousel } from '@/shared'

import type { InjectedCarousel } from '@/components/Carousel'

/**
 * Finds the carousel a part belongs to: its `carousel` prop, else the injected one.
 * The returned getter gives `null` whenever the part should render nothing.
 */
export function useCarouselContext<T extends InjectedCarousel>(
  props: { carousel?: T },
  partName: string
): () => InjectedCarousel | null {
  const injected = inject(injectCarousel, null)

  // A template ref is still undefined on the first render, so only a prop that
  // was never passed is a mistake
  if (!injected && !('carousel' in (getCurrentInstance()!.vnode.props ?? {}))) {
    console.warn(
      `[vue3-carousel]: A carousel component must be provided for the ${partName} component to display`
    )
  }

  return () => {
    const carousel = props.carousel ?? injected
    return !carousel || carousel.isLocked || carousel.isMarquee ? null : carousel
  }
}
