# Breakpoints

A row that shows more photos when it has more room, from one to four.

## When to use it

Use it when the same carousel appears on phones and wide screens, or in both a sidebar and a full-width section.

## Demo

Eight photos in a box you can resize. Drag its bottom right corner: the number of photos changes at 300, 400 and 500 pixels.

## Parts and settings used

- [`breakpoints`](https://vue3-carousel.ismail9k.com/config.md): the settings to change from each minimum width
- [`breakpointMode: 'carousel'`](https://vue3-carousel.ismail9k.com/config.md): measures the carousel instead of the window
- [`itemsToScroll`](https://vue3-carousel.ismail9k.com/config.md): the photos in view, so Next shows new ones each time
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md): lines the first photo up with the edge
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a responsive photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/breakpoints.md
Use: Carousel and Slide with one photo per slide; itemsToShow 1, gap 8, snapAlign "start" and a fixed height of 200; breakpoints with breakpointMode "carousel" for 2 photos from 300px, 3 from 400px and 4 from 500px, each with itemsToScroll set to the same number; Navigation in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Choose the widths from the size its images need, and keep itemsToScroll in step with itemsToShow. Leave out the resizable box, which is only for the demo.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about.
Do not: write a resize listener, read the window width or render a different carousel per screen size, because breakpoints already does this.
Check: the number of photos changes at each width when the space around the carousel is resized; next shows new photos on every press; the previous button is disabled at the start and the next button at the end; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 1,
  gap: 8,
  snapAlign: 'start',
  // 'carousel' measures the carousel itself, 'viewport' (default) the window
  breakpointMode: 'carousel',
  // Each key is a minimum width in pixels; settings it leaves out keep the value above
  breakpoints: {
    300: { itemsToShow: 2, itemsToScroll: 2 },
    400: { itemsToShow: 3, itemsToScroll: 3 },
    500: { itemsToShow: 4, itemsToScroll: 4 },
  },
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
  <!-- Only for the demo: drag the bottom right corner to change the width -->
  <div class="resizable">
    <Carousel v-bind="settings" class="photos">
      <Slide v-for="photo in photos" :key="photo.id">
        <img :src="photo.url" :alt="photo.alt" />
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </div>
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

.resizable {
  border: 2px dashed gray;
  max-width: 100%;
  overflow: auto;
  padding: 2px;
  resize: horizontal;
}
</style>
```
