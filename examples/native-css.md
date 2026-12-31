# Native CSS

A row of photos scrolled by the browser itself, with buttons and markers drawn in CSS where the browser supports them.

## When to use it

Use it when the browser's own scrolling feel matters most, especially on touch screens. It has no loop, fade or mouse drag; when you need those, start from the [basic](https://vue3-carousel.ismail9k.com/examples/basic.md) example.

## Demo

Eight photos, with part of the third in view. Swipe, scroll sideways or use the buttons.

## Parts and settings used

- [`nativeCss`](https://vue3-carousel.ismail9k.com/config.md#native-css-mode): lets the browser scroll and snap; `navigation` and `pagination` ask it to draw the [controls](https://vue3-carousel.ismail9k.com/config.md#css-only-controls)
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md) and [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md): the fallback, hidden where the browser draws its own
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md): a fraction leaves part of the next photo in view, which shows there is more
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md): lines photos up with the edge
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that uses native browser scrolling in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/native-css.md
Use: Carousel and Slide with one photo per slide; nativeCss with navigation and pagination set to true; itemsToShow 2.5, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination in the addons slot as the fallback for browsers without CSS scroll buttons.
Adapt: take the photos, their descriptions, sizes and colors from this project. Style both kinds of controls with the --vc-nav and --vc-pgn variables.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; Navigation and Pagination stay in the addons slot, even if they are hidden in your browser.
Do not: set wrapAround, slideEffect "fade", mouseDrag or mouseWheel, because they are off in this mode; do not write scroll or snap code.
Check: swiping or scrolling sideways moves the row and it settles on a photo; only one set of buttons and markers is visible; the buttons and markers move the row; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 2.5,
  gap: 8,
  snapAlign: 'start',
  // Buttons and markers drawn by the browser where it supports them;
  // Navigation and Pagination below are the fallback elsewhere
  nativeCss: { navigation: true, pagination: true },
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
