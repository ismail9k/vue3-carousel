<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 200,
  itemsToShow: 3.5,
  wrapAround: true,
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
  url: `https://picsum.photos/id/${photo.id}/800/600`,
}))
</script>

<template>
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.photos .carousel__viewport {
  perspective: 2000px;
}

.photos .carousel__track {
  transform-style: preserve-3d;
}

/* Photos before the previous one */
.photos .carousel__slide {
  opacity: 0.7;
  transform: translateX(10px) rotateY(-12deg) scale(0.9);
}

.photos.is-dragging .carousel__slide,
.photos .carousel__slide--sliding {
  transition:
    opacity 300ms,
    transform 300ms;
}

.photos .carousel__slide--prev {
  opacity: 0.9;
  transform: rotateY(-10deg) scale(0.95);
}

.photos .carousel__slide--active {
  opacity: 1;
  transform: rotateY(0) scale(1);
}

/* Photos after the next one */
.photos .carousel__slide--next ~ .carousel__slide {
  opacity: 0.7;
  transform: translateX(-10px) rotateY(12deg) scale(0.9);
}

.photos .carousel__slide--next {
  opacity: 0.9;
  transform: rotateY(10deg) scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .photos.is-dragging .carousel__slide,
  .photos .carousel__slide--sliding {
    transition: none;
  }
}
</style>
