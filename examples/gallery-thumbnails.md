# Gallery with Thumbnails

One large photo at a time, with a counter on it and a row of small pictures below to jump between photos.

## When to use it

Use it when people look through a set of images of one thing, such as a product, a home or a trip. For many separate items that lead to other pages, product cards fit better.

## Demo

Eight photos. Selecting a small picture opens its photo, and the row scrolls to keep the current one in view.

## Parts and settings used

- [`Thumbnails`](https://vue3-carousel.ismail9k.com/components/thumbnails.md): the row of small pictures, placed after the carousel and connected with a template ref
- [`Counter`](https://vue3-carousel.ismail9k.com/components/counter.md): the position as text, such as "3 / 8"
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`height`](https://vue3-carousel.ismail9k.com/config.md): the same frame for every photo
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): labels that say "photo" instead of "slide"

## Prompt

```text
Build a photo gallery with thumbnails in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/gallery-thumbnails.md
Use: Carousel and Slide with itemsToShow 1 and a fixed height for the large photo; Navigation and Counter in the addons slot; Thumbnails after the Carousel, connected with :carousel and a template ref, with a small image in its default slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Load a small version of each image for the thumbnails if the project has one.
Keep: every large photo has alt text that describes it; thumbnail images have an empty alt because their buttons are already labelled; the current thumbnail is clearly marked with more than a slight color change; photos are cropped or fitted the same way so the frame does not change size.
Do not: write your own thumbnail buttons, active state, scrolling or second carousel, because Thumbnails already does this; do not add autoplay, since people look at photos at their own pace.
Check: selecting a thumbnail opens its photo and updates the counter; going to the last photo with the next button scrolls the row, and the page itself does not move; every thumbnail can be reached and opened with the keyboard; at 375px wide the row scrolls and the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Counter, Navigation, Slide, Thumbnails } from 'vue3-carousel'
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
```
