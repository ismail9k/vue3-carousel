# Choosing Parts

Pick the parts and settings a use case needs, and combine them instead of writing carousel logic by hand.

`Carousel` and `Slide` are the base of every carousel. **Parts** are optional components placed in the `addons` slot. **Settings** are props on `Carousel`.

## Starter

A complete component to build from. Remove what the use case does not need.

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import {
  Carousel,
  Navigation as CarouselNavigation,
  Pagination as CarouselPagination,
  Slide,
} from 'vue3-carousel'

defineProps({
  items: { type: Array, required: true }, // [{ id, title }]
})

const settings = {
  itemsToShow: 1,
  gap: 16,
  snapAlign: 'start',
  // Based on the carousel's own width, so it fits any layout
  breakpointMode: 'carousel',
  breakpoints: {
    600: { itemsToShow: 2, itemsToScroll: 2 },
    960: { itemsToShow: 3, itemsToScroll: 3 },
  },
  i18n: { ariaGallery: 'Featured items' },
}
</script>

<template>
  <Carousel v-bind="settings">
    <Slide v-for="item in items" :key="item.id">
      <h3>{{ item.title }}</h3>
    </Slide>
    <template #addons>
      <CarouselNavigation />
      <CarouselPagination paginate-by-items-to-show />
    </template>
  </Carousel>
</template>
```

## From need to part or setting

| Need                          | Use                                             | Notes                                                                                                                |
| ----------------------------- | ----------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Previous and next buttons     | [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md)          | `prev` and `next` slots replace the icons                                                                             |
| Dots                          | [`Pagination`](https://vue3-carousel.ismail9k.com/components/pagination.md)          | `paginate-by-items-to-show` gives one dot per page                                                                    |
| Pictures to jump between slides | [`Thumbnails`](https://vue3-carousel.ismail9k.com/components/thumbnails.md)        | Place it after the carousel                                                                                           |
| Position as text              | [`Counter`](https://vue3-carousel.ismail9k.com/components/counter.md)                | The slot changes the wording                                                                                          |
| Position as a bar             | [`Progress`](https://vue3-carousel.ismail9k.com/components/progress.md)              | Shows the current slide, not the time left                                                                            |
| Advance on its own            | [`Autoplay`](https://vue3-carousel.ismail9k.com/components/autoplay.md)              | Includes the pause button, and waits on hover and focus                                                               |
| Endless loop                  | `wrapAround`                                    | Without it, `Autoplay` pauses at the last slide                                                                       |
| Fade instead of slide         | `slideEffect: 'fade'`                           | Shows one slide at a time                                                                                             |
| Continuous ticker             | `marquee`, `marqueeSpeed`                       | Never stops on a slide, so parts render nothing. Set `pauseAutoplayOnHover` to stop it under the pointer               |
| Several slides per view       | `itemsToShow`, `gap`, [`breakpoints`](https://vue3-carousel.ismail9k.com/config.md)  | A fraction such as `1.2` shows part of the next slide. `breakpointMode: 'carousel'` measures the carousel, not the window |
| Move a page at a time         | `itemsToScroll`                                 | Set it to the whole slides in view, also in `breakpoints`. With 1, the last presses of Next select a slide that is already visible, so nothing moves |
| Vertical                      | `dir: 'ttb'` and `height`                       | A number for `height` is required                                                                                     |
| Right-to-left                 | `dir: 'rtl'`                                    | Buttons, dots, thumbnails and the bar follow it                                                                       |
| Mouse wheel                   | [`mouseWheel`](https://vue3-carousel.ismail9k.com/config.md)                         |                                                                                                                      |
| Browser scrolling             | [`nativeCss`](https://vue3-carousel.ismail9k.com/config.md)                          | Turns off `wrapAround`, fade and mouse drag                                                                           |
| Slides of different heights   | `adaptiveHeight`                                |                                                                                                                      |
| Nothing to scroll             | `disableWhenSlidesFit`                          | Hides the parts when every slide fits                                                                                 |
| Two carousels in sync         | The same `v-model` on both                      | For a row of small pictures, `Thumbnails` is simpler                                                                  |
| A button of your own          | `next()`, `prev()`, `slideTo()`                 | See [methods](https://vue3-carousel.ismail9k.com/api/methods.md)                                                                                           |

All settings are in the [configuration](https://vue3-carousel.ismail9k.com/config.md).

## Placing a part outside the carousel

A part inside the `addons` slot finds its carousel by itself. Anywhere else, give it the carousel through a template ref:

```vue
<script setup>
import { Carousel, Counter as CarouselCounter, Slide } from 'vue3-carousel'
import { ref } from 'vue'

const carousel = ref()
</script>

<template>
  <CarouselCounter :carousel="carousel" />
  <Carousel ref="carousel">
    <Slide v-for="slide in 5" :key="slide">{{ slide }}</Slide>
  </Carousel>
</template>
```

## Rules

- Import `vue3-carousel/carousel.css` once.
- Put parts in the `addons` slot, or pass them the `carousel` prop.
- Do not combine `Autoplay` with the carousel's `autoplay` prop. They are two timers for the same job.
- Do not write timers, transforms, scroll handling or slide index math. A part or a setting already does it.
- Give every carousel a meaningful name with `i18n: { ariaGallery: '...' }`.
- Style the parts with their `--vc-*` variables. Black is the default color, so set them on a dark background.
