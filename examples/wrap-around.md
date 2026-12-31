# Wrap Around

A row of photos that continues from the last one to the first, in both directions.

## When to use it

Use it when the order does not matter and people can start anywhere. When people need to know where a list ends, such as search results, leave the loop off.

## Demo

Eight photos, two at a time. Go back from the first photo to reach the last one.

## Parts and settings used

- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): makes the row endless; the carousel copies slides at both ends, so there is no gap
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md) and [`gap`](https://vue3-carousel.ismail9k.com/config.md): two photos in view with a small space between them
- [`height`](https://vue3-carousel.ismail9k.com/config.md): keeps the page still while images load
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build an endless photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/wrap-around.md
Use: Carousel and Slide with one photo per slide; wrapAround for the loop; itemsToShow 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use more photos than itemsToShow, so the same photo is not in view twice.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about.
Do not: copy slides, reset the position or write index math for the loop, because wrapAround already does this.
Check: next on the last photo shows the first one and previous on the first shows the last, both without a jump or a gap; neither button is ever disabled; dragging past the end works the same way; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 2,
  gap: 8,
  snapAlign: 'start',
  // Continues from the last photo to the first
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
</style>
```
