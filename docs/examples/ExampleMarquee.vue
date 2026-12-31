<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide } from '../../dist/carousel.mjs'

const settings = {
  height: 160,
  itemsToShow: 3,
  gap: 8,
  marquee: true,
  // Pixels per second
  marqueeSpeed: 60,
  // Also pauses the marquee
  pauseAutoplayOnHover: true,
  i18n: { ariaGallery: 'Travel photos' },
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
  </Carousel>
</template>

<style>
.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  /* Outranks the library rule that starts the animation */
  .photos.carousel.is-marquee .carousel__track {
    animation-play-state: paused;
  }
}
</style>
