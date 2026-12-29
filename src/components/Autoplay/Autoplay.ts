import {
  computed,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  PropType,
  ref,
  SlotsType,
  watch,
} from 'vue'

import { useCarouselContext } from '@/composables'
import { DEFAULT_CLASS_PREFIX } from '@/shared'
import { getCanonicalIndex } from '@/utils'

import { Icon } from '../Icon'

import { AutoplayProps } from './Autoplay.types'

// Everything that can end a press: a dragged link or a context menu gets no mouseup
const RELEASE_EVENTS = ['mouseup', 'touchend', 'touchcancel', 'dragend', 'contextmenu']

export const Autoplay = defineComponent({
  name: 'CarouselAutoplay',
  props: {
    carousel: {
      type: Object as PropType<AutoplayProps['carousel']>,
    },
    // time each slide stays in ms
    delay: {
      default: 5000,
      type: Number,
      validator(value: number) {
        const isValid = value > 0
        if (!isValid) {
          console.warn(
            `[vue3-carousel]: Invalid delay "${value}". It must be greater than 0.`
          )
        }
        return isValid
      },
    },
  },
  slots: Object as SlotsType<{
    default: { isPlaying: boolean; toggle: () => void }
  }>,
  setup(props, { slots }) {
    const getCarousel = useCarouselContext(props, 'autoplay')

    // Playing is what the user chose; holding is temporary and keeps that choice
    const isPlaying = ref(true)
    const isMounted = ref(false)
    const isHidden = ref(false)
    const isHovered = ref(false)
    const isFocused = ref(false)
    const isPressed = ref(false)
    // Play was pressed from inside the carousel: without this the pointer or focus
    // on the button would hold the timer it just started
    const ignoreHold = ref(false)

    const isEngaged = computed(() => isHovered.value || isFocused.value)
    const isHolding = computed(
      () => isHidden.value || isPressed.value || (!ignoreHold.value && isEngaged.value)
    )

    const hasAutoplayProp = computed(() => Number(getCarousel()?.config.autoplay) > 0)
    const isRunning = computed(() => {
      const carousel = getCarousel()
      return (
        !!carousel &&
        carousel.config.enabled !== false &&
        carousel.slidesCount > 1 &&
        !hasAutoplayProp.value &&
        props.delay > 0 &&
        isMounted.value &&
        isPlaying.value &&
        !isHolding.value
      )
    })

    const isAtEnd = (): boolean => {
      const carousel = getCarousel()
      return (
        !!carousel &&
        !carousel.config.wrapAround &&
        carousel.currentSlide >= carousel.maxSlide
      )
    }

    const tick = (): void => {
      if (isAtEnd()) {
        isPlaying.value = false
      } else {
        getCarousel()?.nav.next()
      }
    }

    const toggle = (): void => {
      isPlaying.value = !isPlaying.value
      if (!isPlaying.value) {
        return
      }
      ignoreHold.value = isEngaged.value
      const carousel = getCarousel()
      if (carousel && isAtEnd()) {
        // Interrupt a slide in progress, which would ignore this call
        carousel.nav.slideTo(carousel.minSlide, carousel.isSliding)
      }
    }

    let hasWarned = false
    watch(
      hasAutoplayProp,
      (value) => {
        if (value && !hasWarned) {
          hasWarned = true
          console.warn(
            `[vue3-carousel]: The Autoplay component is ignored because the carousel's "autoplay" prop is set. Use one of them.`
          )
        }
      },
      { immediate: true }
    )

    watch(isEngaged, (engaged) => {
      if (!engaged) {
        ignoreHold.value = false
      }
    })

    watch([getCarousel, () => getCarousel()?.currentSlide], ([carousel], [previous]) => {
      if (carousel === previous && carousel?.slidesCount && isAtEnd()) {
        isPlaying.value = false
      }
    })

    // The canonical index does not change at a loop seam, where currentSlide moves
    // twice for one step. An interval retries when next() is ignored mid-transition.
    watch(
      [
        getCarousel,
        isRunning,
        () => props.delay,
        () => {
          const carousel = getCarousel()
          return (
            carousel && getCanonicalIndex(carousel.currentSlide, carousel.slidesCount)
          )
        },
      ],
      ([carousel, running, delay], _, onCleanup) => {
        if (!carousel || !running) {
          return
        }
        const timer = setInterval(tick, delay)
        carousel.setAutoplaying(true)
        onCleanup(() => {
          clearInterval(timer)
          carousel.setAutoplaying(false)
        })
      }
    )

    const release = (): void => {
      isPressed.value = false
    }
    const updateVisibility = (): void => {
      isHidden.value = document.hidden
    }

    watch(
      () => getCarousel()?.viewport?.parentElement,
      (root, _, onCleanup) => {
        if (!root) {
          return
        }
        const listeners: Record<string, (event: Event) => void> = {
          // A tap also "enters" but may never leave
          pointerenter: (event) => {
            isHovered.value = (event as PointerEvent).pointerType !== 'touch'
          },
          pointerleave: () => {
            isHovered.value = false
          },
          // A mouse click focuses too, and would hold after the pointer has left
          focusin: (event) => {
            isFocused.value = (event.target as Element).matches(':focus-visible')
          },
          focusout: (event) => {
            if (!root.contains((event as FocusEvent).relatedTarget as Node | null)) {
              isFocused.value = false
            }
          },
          mousedown: () => {
            isPressed.value = true
          },
          touchstart: () => {
            isPressed.value = true
          },
        }
        Object.entries(listeners).forEach(([type, listener]) =>
          root.addEventListener(type, listener, { passive: true })
        )
        onCleanup(() => {
          Object.entries(listeners).forEach(([type, listener]) =>
            root.removeEventListener(type, listener)
          )
          isHovered.value = isFocused.value = isPressed.value = false
        })
      },
      { immediate: true }
    )

    onMounted(() => {
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
        isPlaying.value = false
      }
      updateVisibility()
      document.addEventListener('visibilitychange', updateVisibility)
      RELEASE_EVENTS.forEach((type) => document.addEventListener(type, release, true))
      isMounted.value = true
    })

    onBeforeUnmount(() => {
      document.removeEventListener('visibilitychange', updateVisibility)
      RELEASE_EVENTS.forEach((type) => document.removeEventListener(type, release, true))
    })

    return () => {
      const carousel = getCarousel()
      if (!carousel || hasAutoplayProp.value) {
        return null
      }
      const { classPrefix, i18n } = carousel.config
      const prefix = classPrefix || DEFAULT_CLASS_PREFIX
      const label = i18n[isPlaying.value ? 'ariaPauseAutoplay' : 'ariaPlayAutoplay']

      return h(
        'button',
        {
          type: 'button',
          class: [
            `${prefix}__autoplay`,
            {
              [`${prefix}__autoplay--playing`]: isPlaying.value,
              [`${prefix}__autoplay--holding`]: isPlaying.value && isHolding.value,
            },
          ],
          'aria-label': label,
          style: { '--vc-autoplay-delay': `${props.delay}ms` },
          title: label,
          onClick: toggle,
        },
        slots.default?.({ isPlaying: isPlaying.value, toggle }) ??
          h(Icon, { name: isPlaying.value ? 'pause' : 'play', carousel })
      )
    }
  },
})
