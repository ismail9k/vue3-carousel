<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

// Shared by both carousels, so moving one moves the other
const currentSlide = ref(0)

const gallerySettings = {
  height: 320,
  itemsToShow: 1,
  slideEffect: 'fade',
  wrapAround: true,
  mouseDrag: false,
  touchDrag: false,
  i18n: { ariaGallery: 'Travel photos' },
}

const rowSettings = {
  height: 80,
  itemsToShow: 5,
  gap: 8,
  wrapAround: true,
  i18n: {
    ariaGallery: 'Choose a photo',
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
  <Carousel v-model="currentSlide" v-bind="gallerySettings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>

  <Carousel v-model="currentSlide" v-bind="rowSettings" class="photos photos--row">
    <Slide v-for="(photo, index) in photos" :key="photo.id">
      <button
        type="button"
        class="choice"
        :aria-label="`Show photo ${index + 1}`"
        :aria-current="index === currentSlide"
        @click="currentSlide = index"
      >
        <!-- Empty alt: the button already has a label -->
        <img :src="photo.url" alt="" />
      </button>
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

.photos--row {
  margin-top: 8px;
}

.choice {
  background: none;
  border: 3px solid transparent;
  border-radius: 11px;
  cursor: pointer;
  height: 100%;
  padding: 0;
  width: 100%;
}

/* The class also marks the copies that make the loop */
.photos--row .carousel__slide--active .choice {
  border-color: #2563eb;
}

.choice:focus-visible {
  outline: 3px solid #2563eb;
  /* Inside the button, because the carousel hides what is outside it */
  outline-offset: -6px;
}
</style>
