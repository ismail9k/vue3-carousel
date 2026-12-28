<script setup>
import '../../dist/carousel.css'
import { Carousel, Counter, Navigation, Slide, Thumbnails } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()

const settings = {
  itemsToShow: 1,
  height: 400,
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
  url: `https://picsum.photos/id/${photo.id}/1200/800`,
  thumbnail: `https://picsum.photos/id/${photo.id}/160/120`,
}))
</script>

<template>
  <div class="gallery">
    <Carousel ref="carousel" v-bind="settings">
      <Slide v-for="photo in photos" :key="photo.id">
        <img :src="photo.url" :alt="photo.alt" class="gallery__photo" />
      </Slide>

      <template #addons>
        <Navigation />
        <Counter />
      </template>
    </Carousel>

    <!-- After the carousel, whose fixed height leaves no room inside -->
    <Thumbnails :carousel="carousel">
      <template #default="{ index }">
        <!-- Empty alt: the button already has a label -->
        <img :src="photos[index].thumbnail" alt="" width="160" height="120" />
      </template>
    </Thumbnails>
  </div>
</template>

<style>
.gallery {
  --vc-counter-background: rgb(0 0 0 / 70%);
  --vc-counter-color: #fff;
  --vc-nav-background: rgb(0 0 0 / 70%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-thumb-active-color: #2563eb;
  display: grid;
  font-family: system-ui, sans-serif;
  gap: 8px;
  /* Lets the row of thumbnails scroll instead of widening the page */
  grid-template-columns: minmax(0, 1fr);
}

.gallery .carousel__prev,
.gallery .carousel__next {
  margin-inline: 12px;
}

.gallery .carousel__counter {
  border-radius: 999px;
  margin: 12px;
}

.gallery__photo {
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
