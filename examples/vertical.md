# Vertical

Photos stacked in a column that moves up and down.

## When to use it

Use it in a tall, narrow space, such as beside a product or an article. On a phone a vertical drag can get in the way of scrolling the page, so a horizontal row often fits better there.

## Demo

Eight photos, two at a time, in an endless column. Drag it up or down or use the buttons and markers.

## Parts and settings used

- [`dir: 'ttb'`](https://vue3-carousel.ismail9k.com/config.md): moves the slides from top to bottom
- [`height`](https://vue3-carousel.ismail9k.com/config.md): required for a vertical carousel, because it sets how much is in view
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): continues from the last photo to the first
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, placed at the top and bottom
- [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md): one marker per photo, to jump to it, placed at the side
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a vertical photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/vertical.md
Use: Carousel and Slide with one photo per slide; dir "ttb" and a height of 400, which a vertical carousel needs; itemsToShow 2, gap 8, snapAlign "start" and wrapAround; Navigation and Pagination in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Set the height from the space it has on the page.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; there is room beside the carousel on small screens, so people can still scroll the page.
Do not: rotate a horizontal carousel with CSS, or write your own drag or scroll handling.
Check: the photos move up and down and two are in view; the buttons are at the top and bottom and the markers at the side; the up and down arrow keys work when the carousel has focus; next on the last photo continues with the first; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel'

const settings = {
  dir: 'ttb',
  // A vertical carousel needs a fixed height
  height: 400,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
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
      <Pagination />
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
