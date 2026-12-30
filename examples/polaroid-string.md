# Polaroids on a String

Instant photos pegged to a sagging string that slide along it and swing as you drag.

## When to use it

Use it for a small set of photos where the mood matters, such as a trip, an event or an about page. When people need to see each photo large or find one quickly, a gallery with thumbnails fits better.

## Demo

Six photos in a loop. Drag them, use the buttons or select a photo at the side: they follow the curve of the string and swing with the speed.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md) and [`Counter`](https://vue3-carousel.ismail9k.com/components/counter.md): placed below the carousel and connected with a template ref
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): keeps the current photo in the middle of the string, with photos on both sides
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md) with [`breakpoints` and `breakpointMode`](https://vue3-carousel.ismail9k.com/config.md): how many photos hang in view, from the carousel's own width
- [`drag`](https://vue3-carousel.ismail9k.com/api/events.md) event and the browser's `transitionrun` event: start the frame loop, which stops when the photos are still
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): labels that say "photo" instead of "slide"

The look is inspired by [Hanging Polaroid Image Carousel](https://21st.dev/@kedhareswer/components/polaroid-line-carousel) by Kedhareswer Naidu, a React component.

## Prompt

```text
Build a carousel of polaroid photos hanging on a string in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/polaroid-string.md
Use: Carousel and Slide with wrapAround and itemsToShow 1.5, more from breakpoints with breakpointMode "carousel"; an SVG curve behind the carousel for the string; one requestAnimationFrame function that reads where each slide is and sets its drop and scale, plus one swing angle for all, as CSS variables; Navigation and Counter below the Carousel, connected with :carousel and a template ref.
Adapt: take the photos, titles, descriptions, colors and fonts from this project. Change how far the string sags in one place, so the curve and the photos stay together.
Keep: every photo has alt text that describes it; the frame loop starts on drag, transitionrun and resize, and stops when the photos are still; the swing is off for people who prefer reduced motion; the transform goes on the photo inside the slide, never on the slide or the track.
Do not: write your own dragging, sliding, looping or index math, because the Carousel already does this; do not add an animation library; do not add autoplay, since people look at photos at their own pace.
Check: each peg stays on the string while dragging and after resizing; photos swing and then come to rest; going past the last photo continues without a jump; selecting a photo at the side brings it to the middle, and dragging does not; the arrow keys work when the carousel has focus; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Counter, Navigation, Slide } from 'vue3-carousel'
import { onBeforeUnmount, onMounted, ref } from 'vue'

const board = ref()
const carousel = ref()
const current = ref(0)

const settings = {
  breakpointMode: 'carousel',
  // About 240px per photo at every width
  breakpoints: {
    480: { itemsToShow: 2 },
    720: { itemsToShow: 3 },
    960: { itemsToShow: 4 },
  },
  height: 400,
  itemsToShow: 1.5,
  transition: 600,
  wrapAround: true,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  {
    id: 1015,
    title: 'Blue Fjord',
    text: 'Still water between steep walls.',
    alt: 'A blue fjord between steep rock walls',
  },
  {
    id: 1016,
    title: 'Red Canyon',
    text: 'The last light on the rock.',
    alt: 'A red rock canyon at sunset',
  },
  {
    id: 1018,
    title: 'Green Hills',
    text: 'A long walk under low clouds.',
    alt: 'A path winding through green hills under low clouds',
  },
  {
    id: 1036,
    title: 'Snow Camp',
    text: 'Warm tents, very cold boots.',
    alt: 'A snowy camp in front of mountain peaks',
  },
  {
    id: 1039,
    title: 'Hidden Falls',
    text: 'We heard it before we saw it.',
    alt: 'A waterfall dropping into a green forest valley',
  },
  {
    id: 49,
    title: 'Windmill Hill',
    text: 'White houses above the sea.',
    alt: 'White houses and a windmill on a hillside above the sea',
  },
].map((photo) => ({ ...photo, url: `https://picsum.photos/id/${photo.id}/480/480` }))

/** How far the middle of the string hangs below its ends, in px */
const SAG = 56

let frame = 0
let runUntil = 0
let lastTime = 0
let lastX = Infinity
let swing = 0
let swingSpeed = 0
let resizeObserver

// The carousel moves the slides; each frame hangs them where the string is
function hangPhotos(time) {
  const { left, width } = board.value.getBoundingClientRect()
  const slides = [...board.value.querySelectorAll('.carousel__slide')].map((el) => ({
    el,
    rect: el.getBoundingClientRect(),
  }))

  for (const { el, rect } of slides) {
    const x = (rect.left + rect.width / 2 - left) / width
    const fromCenter = Math.min(1, (Math.abs(x - 0.5) * width) / rect.width)
    // Past the ends of the string, stay level with them
    const drop = Math.max(0, 4 * SAG * x * (1 - x))
    el.style.setProperty('--drop', `${drop}px`)
    el.style.setProperty('--scale', 1 - 0.1 * fromCenter)
  }

  // Follow a real slide, since clones come and go
  const x =
    slides.find(({ el }) => !el.matches('.carousel__slide--clone'))?.rect.left ?? 0
  const seconds = Math.min(0.03, Math.max(0.001, (time - lastTime) / 1000))
  // A jump this big is the first frame or the loop starting over, not movement
  const moved = Math.abs(x - lastX) > width / 2 ? 0 : x - lastX
  lastX = x
  lastTime = time

  // A spring pulled by the speed of the photos, which trail behind their pegs
  const target = Math.max(-12, Math.min(12, moved / seconds / 100))
  swingSpeed += ((target - swing) * 60 - swingSpeed * 5) * seconds
  swing += swingSpeed * seconds
  board.value.style.setProperty('--swing', `${swing}deg`)

  const isSwinging = Math.abs(swing) + Math.abs(swingSpeed) > 0.05
  frame = time < runUntil || isSwinging ? requestAnimationFrame(hangPhotos) : 0
}

function keepHanging() {
  // Longer than one transition, after which the loop stops with the swing
  runUntil = performance.now() + settings.transition + 400
  frame ||= requestAnimationFrame(hangPhotos)
}

onMounted(() => {
  resizeObserver = new ResizeObserver(keepHanging)
  resizeObserver.observe(board.value)
})

onBeforeUnmount(() => {
  resizeObserver.disconnect()
  cancelAnimationFrame(frame)
})
</script>

<template>
  <div ref="board" class="polaroids">
    <svg
      class="polaroids__string"
      :height="SAG"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d="M0 0 Q50 200 100 0" vector-effect="non-scaling-stroke" />
    </svg>

    <!-- transitionrun also covers the slide back after a short drag -->
    <Carousel
      ref="carousel"
      v-model="current"
      v-bind="settings"
      @drag="keepHanging"
      @transitionrun="keepHanging"
    >
      <Slide v-for="photo in photos" :key="photo.id" v-slot="{ currentIndex }">
        <figure class="polaroid" @click="carousel.slideTo(currentIndex)">
          <img :src="photo.url" :alt="photo.alt" width="480" height="480" />
          <figcaption>{{ photo.title }}</figcaption>
        </figure>
      </Slide>
    </Carousel>

    <div class="polaroids__footer">
      <p>
        <strong>{{ photos[current].title }}</strong>
        {{ photos[current].text }}
      </p>
      <Counter :carousel="carousel" />
      <Navigation :carousel="carousel" />
    </div>
  </div>
</template>

<style>
.polaroids {
  --string-top: 28px;
  --vc-counter-color: #57534e;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #1c1917;
  --vc-nav-color-hover: #1c1917;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  background: #eeedeb;
  color: #1c1917;
  font-family: system-ui, sans-serif;
  overflow: hidden;
  position: relative;
}

.polaroids__string {
  inset: var(--string-top) 0 auto;
  overflow: visible;
  position: absolute;
  width: 100%;
}

.polaroids__string path {
  fill: none;
  stroke: #78716c;
  stroke-width: 2px;
}

.polaroids .carousel__slide {
  align-items: flex-start;
  padding-top: var(--string-top);
}

.polaroid {
  background: #fff;
  box-shadow: 0 12px 24px rgb(0 0 0 / 18%);
  cursor: grab;
  margin: 0;
  padding: 12px 12px 0;
  position: relative;
  transform: translateY(var(--drop, 0)) rotate(var(--swing, 0deg)) scale(var(--scale, 1));
  /* The peg, so photos hang and swing from it */
  transform-origin: top;
  width: min(100% - 16px, 240px);
}

.polaroids .is-dragging .polaroid {
  cursor: grabbing;
}

.polaroid::before {
  background: linear-gradient(90deg, #d6b27c, #b98d52);
  border-radius: 2px;
  box-shadow: 0 1px 2px rgb(0 0 0 / 30%);
  content: '';
  height: 32px;
  inset: -14px auto auto calc(50% - 6px);
  position: absolute;
  width: 12px;
}

.polaroid img {
  aspect-ratio: 1;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.polaroid figcaption {
  font:
    italic 18px/52px Georgia,
    serif;
  text-align: center;
}

.polaroids__footer {
  align-items: center;
  display: flex;
  gap: 8px;
  padding: 0 16px 16px;
}

.polaroids__footer p {
  flex: 1;
  line-height: 1.5;
  margin: 0;
}

.polaroids__footer strong {
  display: block;
}

/* In the row instead of over the photos */
.polaroids .carousel__prev,
.polaroids .carousel__next {
  border: 1px solid #a8a29e;
  flex-shrink: 0;
  position: static;
  transform: none;
}

@media (prefers-reduced-motion: reduce) {
  .polaroid {
    transform: translateY(var(--drop, 0)) scale(var(--scale, 1));
  }
}
</style>
```
