<script setup>
import '../../dist/carousel.css'
import { Carousel, Counter, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()
const current = ref(0)
const drag = ref({ x: 0, y: 0 })
// The card that travels between the top and the bottom of the pile
const moving = ref()

const settings = {
  height: 400,
  // Fade puts every slide in the same place; the styles below turn that into a pile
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
  {
    id: 1036,
    tilt: -4,
    title: 'First snow',
    text: 'A winter camp below the peaks',
    alt: 'A snowy camp in front of mountain peaks',
  },
  {
    id: 1016,
    tilt: 5,
    title: 'Red canyon',
    text: 'The last light of the day',
    alt: 'A red rock canyon at sunset',
  },
  {
    id: 1039,
    tilt: -6,
    title: 'Hidden falls',
    text: 'Two hours along the forest trail',
    alt: 'A waterfall dropping into a green forest valley',
  },
  {
    id: 1015,
    tilt: 3,
    title: 'Quiet fjord',
    text: 'The view from the upper path',
    alt: 'A blue fjord between steep rock walls',
  },
  {
    id: 1018,
    tilt: -3,
    title: 'Green hills',
    text: 'Low clouds after the rain',
    alt: 'A path winding through green hills under low clouds',
  },
].map((photo) => ({
  ...photo,
  url: `https://picsum.photos/id/${photo.id}/600/800`,
}))

// 0 is the top card, 1 the card below it, and so on
const depth = (index) => (index - current.value + photos.length) % photos.length

const resetDrag = () => (drag.value = { x: 0, y: 0 })

const onSlideStart = ({ slidingToIndex, currentSlideIndex }) => {
  const isNext = slidingToIndex > currentSlideIndex
  const index = isNext ? currentSlideIndex : slidingToIndex
  moving.value = { index: (index + photos.length) % photos.length, isNext }
}

const onSlideEnd = () => {
  moving.value = undefined
  resetDrag()
}
</script>

<template>
  <div class="deck" :style="{ '--drag-x': drag.x, '--drag-y': drag.y }">
    <Carousel
      ref="carousel"
      v-model="current"
      v-bind="settings"
      @drag="drag = { x: $event.deltaX, y: $event.deltaY }"
      @pointerdown="resetDrag"
      @slide-start="onSlideStart"
      @slide-end="onSlideEnd"
    >
      <Slide
        v-for="(photo, index) in photos"
        :key="photo.id"
        class="deck__card"
        :class="{
          'deck__card--top': depth(index) === 0,
          'deck__card--to-bottom': moving?.index === index && moving.isNext,
          'deck__card--to-top': moving?.index === index && !moving.isNext,
        }"
        :style="{ '--tilt': `${photo.tilt}deg`, zIndex: photos.length - depth(index) }"
      >
        <img :src="photo.url" :alt="photo.alt" />
      </Slide>
    </Carousel>

    <div class="deck__footer">
      <Navigation :carousel="carousel" />
      <div class="deck__caption">
        <strong>{{ photos[current].title }}</strong>
        <span>{{ photos[current].text }}</span>
      </div>
      <Counter :carousel="carousel" />
    </div>
  </div>
</template>

<style>
.deck {
  --vc-nav-background: #fff;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #111827;
  --vc-nav-color-hover: #111827;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  font-family: system-ui, sans-serif;
  /* Cards leave the pile sideways without widening the page */
  overflow: clip;
  padding: 32px 16px 16px;
}

.deck .carousel,
.deck__footer {
  margin-inline: auto;
  max-width: 300px;
}

.deck .carousel__viewport {
  overflow: visible;
}

/* Copies made for the loop; the pile shows every card already */
.deck .carousel__slide--clone {
  display: none;
}

.deck .carousel .deck__card {
  cursor: grab;
  opacity: 1;
  transform: rotate(var(--tilt));
  transition: transform 400ms ease-out;
}

.deck .carousel .deck__card--top {
  pointer-events: auto;
  transform: none;
}

.deck .carousel.is-dragging .deck__card--top {
  cursor: grabbing;
  transform: translate(calc(var(--drag-x) * 1px), calc(var(--drag-y) * 1px))
    rotate(calc(var(--drag-x) * 0.05deg));
  transition: none;
}

.deck .carousel .deck__card--to-bottom {
  animation: deck-to-bottom var(--vc-transition-duration) ease-in-out;
}

.deck .carousel .deck__card--to-top {
  animation: deck-to-top var(--vc-transition-duration) ease-in-out;
}

/* Out to the side, then under the pile. Starts where a drag let go */
@keyframes deck-to-bottom {
  from {
    transform: translate(calc(var(--drag-x) * 1px), calc(var(--drag-y) * 1px))
      rotate(calc(var(--drag-x) * 0.05deg));
    z-index: 10;
  }

  50% {
    transform: translateX(-110%) rotate(-10deg);
    z-index: 10;
  }

  51% {
    z-index: 0;
  }
}

/* The same way back */
@keyframes deck-to-top {
  from {
    transform: rotate(var(--tilt));
    z-index: 0;
  }

  49% {
    z-index: 0;
  }

  50% {
    transform: translateX(-110%) rotate(-10deg);
    z-index: 10;
  }
}

.deck__card img {
  border-radius: 16px;
  box-shadow: 0 4px 16px rgb(0 0 0 / 25%);
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.deck__footer {
  align-items: center;
  display: flex;
  gap: 12px;
  margin-block-start: 32px;
}

/* The buttons sit in the row instead of over the slides */
.deck .carousel__prev,
.deck .carousel__next {
  border: 1px solid #d1d5db;
  flex-shrink: 0;
  position: static;
  transform: none;
}

.deck .carousel__next {
  order: 1;
}

.deck .carousel__counter {
  flex-shrink: 0;
  padding: 0;
}

.deck__caption {
  display: grid;
  flex: 1;
  font-size: 14px;
  line-height: 1.4;
  /* Room for two lines of text, so the page does not move */
  min-height: 64px;
}

.deck__caption strong {
  font-size: 18px;
}

@media (prefers-reduced-motion: reduce) {
  .deck .carousel .deck__card {
    animation: none;
    transition: none;
  }
}
</style>
