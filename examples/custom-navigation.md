# Custom Navigation

One photo at a time, moved by your own buttons and a list to choose from.

## When to use it

Use it when the controls must be part of your own layout or use your own button component. To change only the icons or colors, the [Navigation](https://vue3-carousel.ismail9k.com/components/navigation.md) slots and variables are simpler.

## Demo

Eight photos. The controls are regular HTML below the carousel.

## Parts and settings used

- [`next()` and `prev()`](https://vue3-carousel.ismail9k.com/api/methods.md): called on the carousel through a template ref
- [`v-model`](https://vue3-carousel.ismail9k.com/config.md): the current photo, shared with the list and used to disable the buttons at the ends
- [`height`](https://vue3-carousel.ismail9k.com/config.md): keeps the page still while images load
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel for screen readers

## Prompt

```text
Build a photo carousel with its own controls in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/custom-navigation.md
Use: Carousel and Slide with itemsToShow 1 and a fixed height of 200; a template ref on the Carousel to call next() and prev() from two buttons; v-model for the current photo, shared with a select element that jumps to any photo.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use its own button and select components if it has them.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the controls are real buttons with text or an aria-label; the previous button is disabled on the first photo and the next button on the last.
Do not: add Navigation as well, move the track yourself or keep a second copy of the current index.
Check: both buttons move one photo; choosing a number opens that photo; dragging the photo updates the number; the buttons are disabled at the ends; everything works with the keyboard; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Slide } from 'vue3-carousel'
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
```
