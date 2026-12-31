# Marquee

A strip of photos that glides past at a constant speed and never stops on one.

## When to use it

Use it for decoration, such as partner logos or a mood strip. When people need to look at or select an item, use a carousel that stops, such as [autoplay](https://vue3-carousel.ismail9k.com/examples/autoplay.md).

## Demo

Eight photos, three at a time. The strip waits while the pointer is over it.

## Parts and settings used

- [`marquee`](https://vue3-carousel.ismail9k.com/config.md): moves the slides without stopping, in a seamless loop
- [`marqueeSpeed`](https://vue3-carousel.ismail9k.com/config.md): the speed in pixels per second
- [`pauseAutoplayOnHover`](https://vue3-carousel.ismail9k.com/config.md): stops the strip under the pointer
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md), [`gap`](https://vue3-carousel.ismail9k.com/config.md) and [`height`](https://vue3-carousel.ismail9k.com/config.md): the size of each photo and the space between them
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the strip for screen readers

## Prompt

```text
Build a continuously moving strip of images in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/marquee.md
Use: Carousel and Slide with one image per slide; marquee with marqueeSpeed 60 and pauseAutoplayOnHover; itemsToShow 3, gap 8 and a fixed height of 160; a prefers-reduced-motion rule that sets animation-play-state to paused on carousel__track, with a selector stronger than .carousel.is-marquee .carousel__track.
Adapt: take the images, their descriptions, sizes and colors from this project. For logos, use object-fit contain and a smaller height.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; nothing important appears only in the strip, because it has no buttons and cannot be dragged; the reduced motion rule stays.
Do not: write your own animation or copy the slides for the loop; do not add Navigation, Pagination, Autoplay or wrapAround, because they do nothing in a marquee.
Check: the strip moves at an even speed and the loop has no jump or gap; it stops under the pointer and goes on when the pointer leaves; with reduced motion turned on in the system it does not move; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Slide } from 'vue3-carousel'

const settings = {
  height: 160,
  itemsToShow: 3,
  gap: 8,
  marquee: true,
  // Pixels per second
  marqueeSpeed: 60,
  // Also pauses the marquee
  pauseAutoplayOnHover: true,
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
  <Carousel v-bind="settings" class="photos">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>
</template>

<style>
.photos img {
  border-radius: 8px;
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

@media (prefers-reduced-motion: reduce) {
  /* Outranks the library rule that starts the animation */
  .photos.carousel.is-marquee .carousel__track {
    animation-play-state: paused;
  }
}
</style>
```
