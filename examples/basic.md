# Basic

A row of photos with buttons and markers, using only a few settings.

## When to use it

Use it as a starting point for any small set of images. For cards with text and links, [product cards](https://vue3-carousel.ismail9k.com/examples/product-cards.md) fit better.

## Demo

Eight photos, two at a time. Drag the row or use the buttons and markers.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md): one marker for every two photos, because of `paginate-by-items-to-show`
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md) and [`gap`](https://vue3-carousel.ismail9k.com/config.md): two photos in view with a small space between them
- [`itemsToScroll`](https://vue3-carousel.ismail9k.com/config.md): two as well, so Next shows new photos each time
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md): lines the first photo up with the edge
- [`height`](https://vue3-carousel.ismail9k.com/config.md): keeps the page still while images load
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a simple photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/basic.md
Use: Carousel and Slide with one photo per slide; itemsToShow 2 with itemsToScroll 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination with paginate-by-items-to-show in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Change itemsToShow and the height to suit the images, and keep itemsToScroll in step with itemsToShow.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the buttons and markers stay visible on light and dark photos.
Do not: write your own scrolling, drag or slide index math, and do not add autoplay or a loop unless the project needs one.
Check: two whole photos are in view, and next shows two new ones; the buttons, the markers, dragging and the arrow keys all move the row; the previous button is disabled at the start and the next button at the end; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 2,
  // Next shows two new photos
  itemsToScroll: 2,
  gap: 8,
  snapAlign: 'start',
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
      <Pagination paginate-by-items-to-show />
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
  --vc-pgn-active-color: #fff;
  --vc-pgn-background-color: rgb(255 255 255 / 60%);
}

.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}
</style>
```
