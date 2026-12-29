# Autoplay Component

The Autoplay component advances the carousel on a timer and gives visitors a button to pause it. (added in 0.20.0)

## Basic Usage

```vue {4,16}
<script setup>
import 'vue3-carousel/carousel.css'
import {
  Autoplay as CarouselAutoplay,
  Carousel,
  Slide,
} from 'vue3-carousel'
</script>

<template>
  <Carousel wrap-around>
    <Slide v-for="slide in 5" :key="slide">
      <!-- slide content -->
    </Slide>
    <template #addons>
      <CarouselAutoplay :delay="4000" />
    </template>
  </Carousel>
</template>
```

::: warning
Do not set the carousel's [`autoplay`](https://vue3-carousel.ismail9k.com/config.md) prop as well. The component then warns, renders nothing and leaves the timer to the prop.
:::

## Props

| Prop       | Type   | Default | Description                                                                           |
| ---------- | ------ | ------- | ------------------------------------------------------------------------------------- |
| `delay`    | Number | 5000    | Time each slide stays, in milliseconds. Any slide change starts the full delay again. |
| `carousel` | Object | -       | The carousel to control, when the component is [placed outside it](https://vue3-carousel.ismail9k.com/choosing-parts.md#placing-a-part-outside-the-carousel). |

The component renders nothing while the carousel is locked by [`disableWhenSlidesFit`](https://vue3-carousel.ismail9k.com/config.md#advanced-options) or is a marquee.

## Playing and holding

**Playing or paused** is what the visitor chose with the button. The icon and the label follow it.

**Holding** is temporary. While playing, the timer waits, without changing the button, as long as:

- the mouse pointer is over the carousel
- keyboard focus is inside the carousel
- a finger or mouse button is held down on the carousel
- the page is hidden, such as in a background tab

When the reason ends, a full delay starts again. Pressing Play starts the timer at once, even though the pointer or focus is still on the button.

The component starts paused for visitors who prefer reduced motion. They can still press Play.

Without [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md) it pauses at the last slide. Pressing Play there starts again from the first slide.

## Slot

The default slot replaces the button's content. It renders inside the button, so it must not contain another button.

| Slot prop   | Type     | Description                                                             |
| ----------- | -------- | ----------------------------------------------------------------------- |
| `isPlaying` | Boolean  | Whether the visitor's choice is playing. It stays `true` while holding. |
| `toggle`    | Function | Switches between playing and paused. The button already calls it on click. |

```vue
<CarouselAutoplay>
  <template #default="{ isPlaying }">{{ isPlaying ? 'Pause' : 'Play' }}</template>
</CarouselAutoplay>
```

## Styling

With a custom [`classPrefix`](https://vue3-carousel.ismail9k.com/components/carousel.md#class-prefix), `carousel` in the class names below is replaced by the prefix.

| Class                         | Applied                                      |
| ----------------------------- | -------------------------------------------- |
| `.carousel__autoplay`          | Always                                       |
| `.carousel__autoplay--playing` | While playing, including while holding       |
| `.carousel__autoplay--holding` | While playing but waiting for the hold to end |

### CSS Custom Properties

| Variable                   | Default Value           | Description                                                             |
| -------------------------- | ----------------------- | ----------------------------------------------------------------------- |
| `--vc-autoplay-background` | `transparent`           | Button background                                                       |
| `--vc-autoplay-color`      | `var(--vc-clr-primary)` | Button color                                                            |
| `--vc-autoplay-size`       | `30px`                  | Button width and height                                                 |
| `--vc-autoplay-delay`      | -                       | Set by the component to `delay`, so your CSS can time an animation with it |

Inside the carousel the button sits at the bottom, on the side where reading starts. Outside, it follows the page layout.

## Accessibility

- The button's label names what it will do: "Pause automatic slides" or "Play automatic slides". Change it with [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n).
- Slide changes are not announced to screen readers while the timer runs. They are announced again when it is paused or holding.
