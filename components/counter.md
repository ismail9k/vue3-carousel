# Counter Component

The Counter component shows the position in the carousel as text, such as "3 / 10". (added in 0.20.0)

## Basic Usage

```vue {5,16}
<script setup>
import 'vue3-carousel/carousel.css'
import {
  Carousel,
  Counter as CarouselCounter,
  Slide,
} from 'vue3-carousel'
</script>

<template>
  <Carousel>
    <Slide v-for="slide in 10" :key="slide">
      <!-- slide content -->
    </Slide>
    <template #addons>
      <CarouselCounter />
    </template>
  </Carousel>
</template>
```

## Props

| Prop       | Type   | Default | Description                                                                                                             |
| ---------- | ------ | ------- | ----------------------------------------------------------------------------------------------------------------------- |
| `carousel` | Object | -       | The carousel to follow, when the component is [placed outside it](https://vue3-carousel.ismail9k.com/choosing-parts.md#placing-a-part-outside-the-carousel). |

The component renders nothing without slides, while the carousel is locked by [`disableWhenSlidesFit`](https://vue3-carousel.ismail9k.com/config.md#advanced-options), and for a marquee.

## Slot

The default slot replaces the text.

| Slot prop | Type   | Description                        |
| --------- | ------ | ---------------------------------- |
| `current` | Number | The current slide, counted from 1  |
| `total`   | Number | The number of slides               |

```vue
<CarouselCounter>
  <template #default="{ current, total }">Photo {{ current }} of {{ total }}</template>
</CarouselCounter>
```

## Styling

With a custom [`classPrefix`](https://vue3-carousel.ismail9k.com/components/carousel.md#class-prefix), `.carousel__counter` starts with the prefix instead.

| Variable                  | Default Value           | Description     |
| ------------------------- | ----------------------- | --------------- |
| `--vc-counter-background` | `transparent`           | Text background |
| `--vc-counter-color`      | `var(--vc-clr-primary)` | Text color      |

Inside the carousel the counter sits at the top, on the side where reading ends. Outside, it follows the page layout.

## Accessibility

The counter is hidden from screen readers, because the carousel already announces the current slide.
