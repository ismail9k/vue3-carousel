# Thumbnails Component

The Thumbnails component renders a row of buttons, one per slide, that open their slide and keep the current one in view. (added in 0.20.0)

## Basic Usage

Place it after the carousel and connect the two with a template ref. Inside a carousel with a fixed `height` there is no room for it.

```vue {6,13,17,22-26}
<script setup>
import 'vue3-carousel/carousel.css'
import {
  Carousel,
  Slide,
  Thumbnails as CarouselThumbnails,
} from 'vue3-carousel'
import { ref } from 'vue'

defineProps({
  photos: { type: Array, required: true }, // [{ id, url, alt }]
})
const carousel = ref()
</script>

<template>
  <Carousel ref="carousel" :height="400">
    <Slide v-for="photo in photos" :key="photo.id">
      <img :src="photo.url" :alt="photo.alt" />
    </Slide>
  </Carousel>
  <CarouselThumbnails :carousel="carousel">
    <template #default="{ index }">
      <img :src="photos[index].url" alt="" />
    </template>
  </CarouselThumbnails>
</template>
```

## Props

| Prop       | Type   | Default | Description                                                                          |
| ---------- | ------ | ------- | ------------------------------------------------------------------------------------ |
| `carousel` | Object | -       | The carousel to control. Not needed when the component is inside the `addons` slot. |

The component renders nothing without slides, while the carousel is locked by [`disableWhenSlidesFit`](https://vue3-carousel.ismail9k.com/config.md#advanced-options), and for a marquee.

## Slot

The default slot is the content of each button. Without it, a button shows its slide number.

| Slot prop  | Type    | Description                          |
| ---------- | ------- | ------------------------------------ |
| `index`    | Number  | The slide's index, counted from 0    |
| `isActive` | Boolean | Whether this is the current slide    |

## Styling

With a custom [`classPrefix`](https://vue3-carousel.ismail9k.com/components/carousel.md#class-prefix), `carousel` in the class names below is replaced by the prefix.

| Class                                  | Element                       |
| -------------------------------------- | ----------------------------- |
| `.carousel__thumbnails`                | The scrolling list            |
| `.carousel__thumbnails-item`           | One list item                 |
| `.carousel__thumbnails-button`         | The button                    |
| `.carousel__thumbnails-button--active` | The button of the current slide |

### CSS Custom Properties

| Variable                  | Default Value           | Description                                  |
| ------------------------- | ----------------------- | -------------------------------------------- |
| `--vc-thumb-active-color` | `var(--vc-clr-primary)` | Border of the current one, and focus outline |
| `--vc-thumb-gap`          | `8px`                   | Gap between thumbnails                       |
| `--vc-thumb-size`         | `80px`                  | Width of a thumbnail                         |

Placed outside the carousel, the component does not inherit variables set on `.carousel`. Set them on `.carousel__thumbnails` or on a shared parent.

Beside a vertical carousel, give the list a `max-height` in pixels, such as the carousel's height. Without one it grows to fit every thumbnail instead of scrolling.

## Accessibility

- Each button is labelled "Navigate to slide 3" and the current one has `aria-current`. Change the label with [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n).
- Give images inside the buttons an empty `alt`, because the button already has a label.
- Only the row scrolls to keep the current thumbnail in view, never the page. It jumps instead of scrolling smoothly for visitors who prefer reduced motion.
