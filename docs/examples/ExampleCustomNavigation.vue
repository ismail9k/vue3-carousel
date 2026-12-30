<script setup>
import '../../dist/carousel.css'
import { Carousel, Slide } from '../../dist/carousel.mjs'
import { ref } from 'vue'

const carousel = ref()
const currentSlide = ref(0)

const settings = {
  height: 200,
  itemsToShow: 1,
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
  <Carousel ref="carousel" v-model="currentSlide" v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>

  <div class="controls">
    <button type="button" :disabled="currentSlide === 0" @click="carousel.prev()">
      Previous
    </button>
    <label>
      Photo
      <select v-model="currentSlide">
        <option v-for="(photo, index) in photos" :key="photo.id" :value="index">
          {{ index + 1 }}
        </option>
      </select>
      of {{ photos.length }}
    </label>
    <button
      type="button"
      :disabled="currentSlide === photos.length - 1"
      @click="carousel.next()"
    >
      Next
    </button>
  </div>
</template>

<style>
.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.controls {
  align-items: center;
  display: flex;
  font-family: system-ui, sans-serif;
  gap: 16px;
  justify-content: center;
  margin-top: 12px;
}
</style>
