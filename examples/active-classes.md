# Active Classes

A row where the current photo stands flat in front and the others tilt away, using only CSS on the slide classes.

## When to use it

Use it to draw attention to the current item in a set of similar images. For stronger effects, see the [3D carousel](https://vue3-carousel.ismail9k.com/examples/3d-carousel.md) or the [viewfinder flip](https://vue3-carousel.ismail9k.com/examples/viewfinder-flip.md).

## Demo

Eight photos in a loop. The current one is full size, and the ones beside it are smaller, turned and lighter.

## Parts and settings used

- [`carousel__slide--active`, `--prev`, `--next` and `--sliding`](https://vue3-carousel.ismail9k.com/components/slide.md): the classes the CSS uses to style each photo by its place
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md): 3.5, so there are photos on both sides of the current one
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): keeps photos on both sides, also at the ends
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that highlights the current photo in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/active-classes.md
Use: Carousel and Slide with one photo per slide; itemsToShow 3.5, wrapAround and a fixed height of 200; Navigation in the addons slot; CSS on carousel__slide--active, --prev and --next for the size, angle and opacity of each photo, with perspective on carousel__viewport; a transition on carousel__slide--sliding and while the carousel has the is-dragging class.
Adapt: take the photos, their descriptions, sizes and colors from this project. Change the angles, scale and opacity to suit its style.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the transition is off when the system asks for reduced motion; the styles apply only inside this carousel.
Do not: work out the current photo in JavaScript or add classes yourself, because the carousel already sets them; do not put a transform on carousel__track, because the carousel moves it.
Check: the current photo is centered, flat and fully opaque, with tilted photos on both sides; the effect follows the buttons and dragging; going from the last photo to the first looks the same as any other step; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  height: 200,
  itemsToShow: 3.5,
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

.photos .carousel__viewport {
  perspective: 2000px;
}

.photos .carousel__track {
  transform-style: preserve-3d;
}

/* Photos before the previous one */
.photos .carousel__slide {
  opacity: 0.7;
  transform: translateX(10px) rotateY(-12deg) scale(0.9);
}

.photos.is-dragging .carousel__slide,
.photos .carousel__slide--sliding {
  transition:
    opacity 300ms,
    transform 300ms;
}

.photos .carousel__slide--prev {
  opacity: 0.9;
  transform: rotateY(-10deg) scale(0.95);
}

.photos .carousel__slide--active {
  opacity: 1;
  transform: rotateY(0) scale(1);
}

/* Photos after the next one */
.photos .carousel__slide--next ~ .carousel__slide {
  opacity: 0.7;
  transform: translateX(-10px) rotateY(12deg) scale(0.9);
}

.photos .carousel__slide--next {
  opacity: 0.9;
  transform: rotateY(10deg) scale(0.95);
}

@media (prefers-reduced-motion: reduce) {
  .photos.is-dragging .carousel__slide,
  .photos .carousel__slide--sliding {
    transition: none;
  }
}
</style>
```
