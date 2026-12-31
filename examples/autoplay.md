# Autoplay

A row of photos that moves on by itself, with a button to pause it.

## When to use it

Use it for photos that people can miss without losing anything. For large messages with text and links, a [hero banner](https://vue3-carousel.ismail9k.com/examples/hero-banner.md) fits better.

## Demo

Eight photos, two at a time. The row moves every four seconds, waits while the pointer or keyboard focus is on it, and can be paused.

## Parts and settings used

- [`Autoplay`](https://vue3-carousel.ismail9k.com/components/autoplay.md): the timer and the pause button; use it instead of the `autoplay` setting, which has no button
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): continues from the last photo to the first; without it `Autoplay` pauses at the last one
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`height`](https://vue3-carousel.ismail9k.com/config.md): keeps the page still while images load
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that moves by itself in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/autoplay.md
Use: Carousel and Slide with one photo per slide; itemsToShow 2, gap 8, snapAlign "start", wrapAround and a fixed height of 200; in the addons slot, Autoplay with a delay of 4000 for the timer and pause button, and Navigation for previous and next.
Adapt: take the photos, their descriptions, sizes and colors from this project. Raise the delay if the slides have text to read.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the pause button stays visible and does not cover anything important.
Do not: write a timer or a hover listener, and do not set the carousel's autoplay prop, because the Autoplay part replaces it.
Check: the row moves after four seconds and continues from the last photo to the first; it waits while the pointer is over it; the pause button stops it and its label changes to "Play automatic slides"; with reduced motion turned on in the system it starts paused; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Autoplay, Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  // Without it, Autoplay pauses at the last photo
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
      <Autoplay :delay="4000" />
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.photos {
  --vc-autoplay-background: rgb(0 0 0 / 70%);
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 40px;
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

.photos .carousel__autoplay {
  border-radius: 50%;
  margin: 8px;
}
</style>
```
