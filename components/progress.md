# Progress Component

The Progress component shows the position in the carousel as a bar that fills up toward the last slide. (added in 0.20.0)

It shows which slide is current, not the time left until the next one.

## Basic Usage

```vue {5,16}
<script setup>
import 'vue3-carousel/carousel.css'
import {
  Carousel,
  Progress as CarouselProgress,
  Slide,
} from 'vue3-carousel'
</script>

<template>
  <Carousel>
    <Slide v-for="slide in 10" :key="slide">
      <!-- slide content -->
    </Slide>
    <template #addons>
      <CarouselProgress />
    </template>
  </Carousel>
</template>
```

## Props

| Prop       | Type   | Default | Description                                                                                                             |
| ---------- | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| `carousel` | Object | -       | The carousel to follow, when the component is [placed outside it](https://vue3-carousel.ismail9k.com/choosing-parts.md#placing-a-part-outside-the-carousel). |

The component renders nothing without slides, while the carousel is locked by [`disableWhenSlidesFit`](https://vue3-carousel.ismail9k.com/config.md#advanced-options), and for a marquee.

## Styling

With a custom [`classPrefix`](https://vue3-carousel.ismail9k.com/components/carousel.md#class-prefix), `carousel` in `.carousel__progress` and `.carousel__progress-bar` is replaced by the prefix.

| Variable                   | Default Value             | Description                                                    |
| -------------------------- | ------------------------- | -------------------------------------------------------------- |
| `--vc-progress-background` | `var(--vc-clr-secondary)` | Color of the empty part                                        |
| `--vc-progress-color`      | `var(--vc-clr-primary)`   | Color of the filled part                                       |
| `--vc-progress-height`     | `4px`                     | Thickness of the bar                                           |
| `--vc-progress`            | -                         | Set by the component on the bar, from 0 to 1                   |

Inside the carousel the bar runs along the bottom edge, or along the side of a vertical carousel. Outside, it takes the width of its parent. A vertical bar takes the height of its parent or flex row, and is at least 100px tall. It fills in the carousel's direction, including right-to-left and bottom-to-top.

## Accessibility

- The bar is hidden from screen readers, because the carousel already announces the current slide.
- It does not animate for visitors who prefer reduced motion.
