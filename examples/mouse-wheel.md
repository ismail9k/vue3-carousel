# Mouse Wheel

A row of photos that also moves with the mouse wheel or a trackpad.

## When to use it

Use it when the carousel is the main thing on the screen, such as a full-screen gallery. In the middle of a long page it stops the page from scrolling while the pointer is over it.

## Demo

Eight photos, two at a time, in a loop. Put the pointer on the row and turn the wheel.

## Parts and settings used

- [`mouseWheel`](https://vue3-carousel.ismail9k.com/config.md#wheel-options): moves one photo per turn of the wheel; its `ignoreCrossAxis` option leaves vertical scrolling to the page
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): continues from the last photo to the first
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, for people without a wheel
- [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md): one marker per photo, to jump to it
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that moves with the mouse wheel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/mouse-wheel.md
Use: Carousel and Slide with one photo per slide; mouseWheel and wrapAround; itemsToShow 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. If the carousel is part of a page that scrolls, set mouseWheel to { ignoreCrossAxis: true }, so only sideways scrolling moves it.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the buttons stay, because not everyone has a wheel.
Do not: add your own wheel listener or throttle, because mouseWheel already does this.
Check: turning the wheel down over the row shows the next photo and turning it up the previous one; the page scrolls as usual when the pointer is outside the row; the buttons and markers work too; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Pagination, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  mouseWheel: true,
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
