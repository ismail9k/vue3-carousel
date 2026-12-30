# Viewfinder Flip

A row of folded photos where the current one turns flat inside a fixed frame, like looking through a viewfinder.

## When to use it

Use it for a small set of square photos where the movement is part of the experience, such as a portfolio or a camera roll. When people need to see the photos in detail, the gallery with thumbnails fits better.

## Demo

Eight photos. Use the buttons, the dots or the arrow keys, drag the row, or select a folded photo to bring it into the frame. Inspired by the [3D Flip Image Carousel](https://21st.dev/@kedhareswer/components/viewfinder-flip-carousel) for React by Kedhareswer Naidu.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md) and [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md): the controls, placed together in one bar
- [`v-model`](https://vue3-carousel.ismail9k.com/config.md): starts on the fourth photo and moves to a folded photo when it is selected
- [`transition` and `transitionEasing`](https://vue3-carousel.ismail9k.com/config.md): shared by the row and the flip, so both move together
- [`height`](https://vue3-carousel.ismail9k.com/config.md): leaves room for the folded photos and the controls
- `carousel__slide--active`: the class the CSS uses to fold the photos before and after the current one

## Prompt

```text
Build a 3D flip photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/viewfinder-flip.md
Use: Carousel and Slide with the default itemsToShow of 1 and a fixed height; CSS that makes .carousel__viewport as wide as one step (70px) with visible overflow, while the carousel itself clips; a --side variable set to -1, 0 or 1 from .carousel__slide--active and its following siblings to fold each photo; Navigation and Pagination in the addons slot, next to an empty frame element; v-model to open a folded photo when it is selected.
Adapt: take the photos, their descriptions, sizes and colors from this project. Change the step and the room around the current photo together with the photo size.
Keep: every photo has alt text that describes it; the frame is hidden from screen readers and lets clicks through; the flip uses the carousel's own transition duration and easing; with reduced motion turned on nothing animates.
Do not: put a transform or a width on .carousel__slide or .carousel__track, because the carousel sets them; do not write key, swipe or drag handlers; do not turn on wrapAround, because the copied slides would replay the flip.
Check: the first and the last photo both stop inside the frame; photos closer to the frame cover the ones further away on both sides; dragging, the arrow keys, the dots and selecting a folded photo all work; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel'
import { ref } from 'vue'

const currentPhoto = ref(3)

const settings = {
  height: 420,
  transition: 600,
  transitionEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNavigateToSlide: 'Show photo {slideNumber}',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

const photos = [
  { id: 1015, alt: 'A blue fjord between steep rock walls' },
  { id: 1016, alt: 'A red rock canyon at sunset' },
  { id: 1018, alt: 'A path winding through green hills under low clouds' },
  { id: 1036, alt: 'A snowy camp in front of mountain peaks' },
  { id: 1039, alt: 'A waterfall dropping into a green forest valley' },
  { id: 58, alt: 'A lighthouse on a rocky shore, in black and white' },
  { id: 49, alt: 'White houses and a windmill on a hillside above the sea' },
  { id: 76, alt: 'A green bicycle leaning on a weathered wooden shed' },
].map((photo) => ({
  ...photo,
  url: `https://picsum.photos/id/${photo.id}/400/400`,
}))
</script>

<template>
  <Carousel v-model="currentPhoto" v-bind="settings" class="flip">
    <Slide v-for="(photo, index) in photos" :key="photo.id" :style="{ '--index': index }">
      <!-- A shortcut for the pointer; the buttons and arrow keys reach every photo -->
      <img
        :src="photo.url"
        :alt="photo.alt"
        class="flip__photo"
        @click="currentPhoto = index"
      />
    </Slide>

    <template #addons>
      <div class="flip__frame" aria-hidden="true" />
      <div class="flip__controls">
        <Navigation />
        <Pagination />
      </div>
    </template>
  </Carousel>
</template>

<style>
.flip {
  --flip-photo: 200px;
  /* Distance between two folded photos */
  --flip-step: 70px;
  /* Extra room on each side of the flat photo */
  --flip-room: 115px;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 32px;
  --vc-nav-width: 32px;
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: #8a8a8a;
  --vc-pgn-border-radius: 4px;
  --vc-pgn-height: 8px;
  --vc-pgn-width: 8px;
  background: #171717;
  overflow: clip;
}

/* One step wide, so the carousel centers every photo, the first and last too */
.flip .carousel__viewport {
  margin-inline: auto;
  overflow: visible;
  width: var(--flip-step);
}

/* -1 before the current photo, 0 on it, 1 after it */
.flip .carousel__slide {
  --side: -1;
}

.flip .carousel__slide--active {
  --side: 0;
  z-index: 1;
}

.flip .carousel__slide--active ~ .carousel__slide {
  --side: 1;
  /* Photos after the current one stack the other way around */
  z-index: calc(-1 * var(--index));
}

.flip__photo {
  border-radius: 8px;
  cursor: pointer;
  flex-shrink: 0;
  height: var(--flip-photo);
  max-width: none;
  object-fit: cover;
  transform: translateX(calc(var(--side) * var(--flip-room))) perspective(800px)
    rotateY(calc(var(--side) * -60deg)) rotateZ(calc(var(--side) * -90deg));
  transition: transform var(--vc-transition-duration) var(--vc-transition-easing);
  width: var(--flip-photo);
}

.flip__frame {
  animation: flip-land 0.4s ease-out;
  border: 2px solid #fff;
  border-radius: 14px;
  height: calc(var(--flip-photo) + 20px);
  inset: 0;
  margin: auto;
  pointer-events: none;
  position: absolute;
  width: calc(var(--flip-photo) + 20px);
}

/* Removed while sliding, so the pulse plays again when a photo lands */
.flip.is-sliding .flip__frame {
  animation: none;
}

@keyframes flip-land {
  40% {
    transform: scale(1.05);
  }
}

.flip__controls {
  align-items: center;
  background: #2a2a2a;
  border-radius: 999px;
  display: flex;
  gap: 12px;
  inset-block-end: 16px;
  inset-inline: 0;
  margin-inline: auto;
  padding: 4px 8px;
  position: absolute;
  width: fit-content;
}

.flip__controls > * {
  position: static;
  transform: none;
}

.flip__controls .carousel__pagination {
  order: 1;
}

.flip__controls .carousel__next {
  order: 2;
}

.flip .carousel__pagination-button {
  transition: width 0.3s;
}

.flip .carousel__pagination-button--active {
  width: 24px;
}

.flip:focus-visible,
.flip button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

.flip:focus-visible {
  outline-offset: -8px;
}

@media (prefers-reduced-motion: reduce) {
  .flip .carousel__track,
  .flip .carousel__pagination-button,
  .flip__photo {
    transition: none;
  }

  .flip__frame {
    animation: none;
  }
}
</style>
```
