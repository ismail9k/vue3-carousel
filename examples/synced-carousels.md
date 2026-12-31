# Synced Carousels

A large photo and a row of small ones, built from two carousels that move together.

## When to use it

Use it when both carousels need their own settings, such as an endless row. For a plain row of small pictures, the [gallery with thumbnails](https://vue3-carousel.ismail9k.com/examples/gallery-thumbnails.md) is simpler and needs one carousel.

## Demo

Eight photos. Select, drag or step through the small ones, and the large photo fades to match.

## Parts and settings used

- [`v-model`](https://vue3-carousel.ismail9k.com/config.md): the same value on both carousels keeps them on the same photo
- [`slideEffect: 'fade'`](https://vue3-carousel.ismail9k.com/config.md): changes the large photo in place
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): makes the row of small photos endless
- [`mouseDrag` and `touchDrag`](https://vue3-carousel.ismail9k.com/config.md): off for the large photo, so only the row is dragged
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, on the row
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo gallery from two synced carousels in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/synced-carousels.md
Use: two Carousels with the same photos and the same v-model; the large one with itemsToShow 1, slideEffect "fade", wrapAround, a height of 320, and mouseDrag and touchDrag off; the row with itemsToShow 5, gap 8, wrapAround, a height of 80 and Navigation in the addons slot; a button in each slide of the row that sets the shared value to its index; the carousel__slide--active class to mark the current one.
Adapt: take the photos, their descriptions, sizes and colors from this project. Load small versions of the images for the row if the project has them.
Keep: every large photo has alt text that describes it; the images in the row have an empty alt because their buttons are labelled; the current one is marked with more than a slight color change; ariaGallery in i18n is different for each carousel.
Do not: copy the index between the carousels with watchers or events, because the shared v-model already does this.
Check: selecting a small photo opens it; dragging the row or using its buttons changes the large photo; going from the last photo to the first works without a jump; the current small photo is clearly marked and can be opened with the keyboard; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'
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
```
