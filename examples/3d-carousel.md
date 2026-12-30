# 3D Carousel

A ring of photos that turns in 3D. Drag it to spin it, and select a photo to see it larger.

## When to use it

Use it for eight to fourteen photos when the look matters more than reading speed, such as a portfolio or an event page. When people need to study each photo, the [gallery with thumbnails](https://vue3-carousel.ismail9k.com/examples/gallery-thumbnails.md) fits better.

## Demo

Twelve photos. The ring follows the pointer, settles on a photo when released, and has no end in either direction.

## Parts and settings used

- [`slideEffect: 'fade'`](https://vue3-carousel.ismail9k.com/config.md): stacks the slides in one place, so CSS can arrange them in a ring
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): continues from the last photo to the first
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`@slide-start`](https://vue3-carousel.ismail9k.com/api/events.md#slide-start) and [`@drag`](https://vue3-carousel.ismail9k.com/api/events.md#drag): tell the CSS how far to turn the ring
- [`height`](https://vue3-carousel.ismail9k.com/config.md): leaves room for the buttons below the ring

The ring itself is custom CSS, because no setting draws one. The carousel still handles dragging, the keyboard, the buttons and the current photo.

The design is inspired by [3D Carousel](https://21st.dev/@cult-ui/components/3d-carousel) by cult/ui.

## Prompt

```text
Build a 3D ring of photos in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/3d-carousel.md
Use: Carousel and Slide with one photo per slide; slideEffect "fade", wrapAround and a fixed height; Navigation in the addons slot; the ring CSS from the reference, turned by slide-start and drag; a native dialog for the large photo.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use eight to fourteen photos; the CSS works out the size of the ring from their number.
Keep: every photo has alt text that describes it and is a real button; the viewport is as wide as one photo, so dragging matches the turn; the turn is added up from slidingToIndex minus currentSlideIndex, so the ring does not spin back at the last photo; the reduced motion rule stays.
Do not: add an animation or 3D library, or write your own drag, keyboard or current photo logic, because the carousel already does this. The only custom transforms are the ones in the ring CSS.
Check: next on the last photo turns the ring one step forward, and previous on the first turns it one step back; a short drag settles back in place; selecting a photo opens it and Escape closes it; only the front photo can be reached with Tab; with reduced motion turned on in the system the ring does not animate; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
import { ref } from 'vue'

const settings = {
  height: 300,
  // Stacks the slides in one place, so the CSS below can arrange them in a ring
  slideEffect: 'fade',
  wrapAround: true,
  transition: 600,
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  { id: 1015, alt: 'A blue fjord between steep rock walls' },
  { id: 1016, alt: 'A red rock canyon at sunset' },
  { id: 29, alt: 'Snowy mountain peaks under a band of cloud' },
  { id: 57, alt: 'A cobbled city street between brick buildings' },
  { id: 1039, alt: 'A waterfall dropping into a green forest valley' },
  { id: 110, alt: 'An orange sunset over a grassy field' },
  { id: 74, alt: 'A small boat on blue water with a city skyline behind it' },
  { id: 28, alt: 'Green forest around a rocky stream' },
  { id: 1036, alt: 'A snowy camp in front of mountain peaks' },
  { id: 84, alt: 'A lit suspension bridge at night, seen from below' },
  { id: 15, alt: 'A thin waterfall behind a rocky riverbed' },
  { id: 37, alt: 'A calm sea behind green bushes with red flowers' },
].map((photo) => ({
  ...photo,
  url: `https://picsum.photos/id/${photo.id}/400/400`,
  large: `https://picsum.photos/id/${photo.id}/1200/800`,
}))

const carousel = ref()
const turned = ref(0)
const dragged = ref(0)

// Counts past the last photo instead of jumping back to 0, so the ring never spins back
const turn = ({ slidingToIndex, currentSlideIndex }) => {
  turned.value += slidingToIndex - currentSlideIndex
}

const drag = ({ deltaX }) => {
  dragged.value = deltaX / carousel.value.data.slideSize
}

const dialog = ref()
const opened = ref(photos[0])

const open = (photo) => {
  opened.value = photo
  dialog.value.showModal()
}
</script>

<template>
  <Carousel
    ref="carousel"
    v-bind="settings"
    class="ring"
    :style="{ '--count': photos.length, '--turned': turned, '--dragged': dragged }"
    @slide-start="turn"
    @drag="drag"
  >
    <Slide v-for="(photo, index) in photos" :key="photo.id" :style="{ '--index': index }">
      <button type="button" class="ring__photo" @click="open(photo)">
        <img :src="photo.url" :alt="photo.alt" />
      </button>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>

  <!-- A click anywhere closes it, and so does Escape -->
  <dialog
    ref="dialog"
    class="ring-dialog"
    :aria-label="opened.alt"
    @click="dialog.close()"
  >
    <img :key="opened.id" :src="opened.large" :alt="opened.alt" />
    <button type="button">Close</button>
  </dialog>
</template>

<style>
.ring {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  overflow: hidden;
}

/* As wide as one photo, so dragging that far turns the ring by one photo */
.ring .carousel__viewport {
  --photo: clamp(72px, 22cqi, 160px);
  --angle: calc(360deg / var(--count));
  --radius: calc(var(--photo) * 0.55 / tan(var(--angle) / 2));
  height: calc(100% - 56px);
  margin-inline: auto;
  overflow: visible;
  perspective: 1000px;
  width: var(--photo);
}

.ring.carousel.is-effect-fade .carousel__track {
  transform: translateZ(calc(var(--radius) * -1))
    rotateY(calc(var(--turned) * var(--angle) * -1));
  transform-style: preserve-3d;
  transition: transform var(--vc-transition-duration) ease-out;
}

/* The class is removed on release, so the ring then settles on a photo by itself */
.ring.carousel.is-dragging .carousel__track {
  transform: translateZ(calc(var(--radius) * -1))
    rotateY(calc((var(--dragged) - var(--turned)) * var(--angle)));
  transition: none;
}

.ring.carousel.is-effect-fade .carousel__slide {
  opacity: 1;
  pointer-events: auto;
  transform: rotateY(calc(var(--index) * var(--angle))) translateZ(var(--radius));
}

/* The ring is already closed, so it needs no copies at its ends */
.ring.carousel.is-effect-fade .carousel__slide--clone {
  display: none;
}

.ring__photo {
  aspect-ratio: 1;
  background: none;
  border: 0;
  border-radius: 16px;
  cursor: pointer;
  padding: 0;
  width: 100%;
}

.ring__photo img {
  border-radius: inherit;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.ring button:focus-visible {
  outline: 3px solid #2563eb;
  outline-offset: 3px;
}

.ring .carousel__prev,
.ring .carousel__next {
  inset-block: auto 8px;
  transform: none;
}

.ring .carousel__prev {
  inset-inline: auto calc(50% + 6px);
}

.ring .carousel__next {
  inset-inline: calc(50% + 6px) auto;
}

.ring-dialog {
  background: none;
  border: 0;
  max-width: none;
  padding: 0;
}

.ring-dialog::backdrop {
  background: rgb(0 0 0 / 80%);
}

.ring-dialog img {
  aspect-ratio: 3 / 2;
  border-radius: 16px;
  display: block;
  width: min(90vw, 120vh);
}

.ring-dialog button {
  background: #fff;
  border: 0;
  border-radius: 999px;
  color: #111827;
  cursor: pointer;
  font:
    600 14px system-ui,
    sans-serif;
  inset: 12px 12px auto auto;
  padding: 10px 16px;
  position: absolute;
}

@media (prefers-reduced-motion: reduce) {
  .ring.carousel.is-effect-fade .carousel__track {
    transition: none;
  }
}
</style>
```
