# Active Classes

A row where the current photo stands flat in front and the others tilt away, using only CSS on the slide classes.

## When to use it

Use it to draw attention to the current item in a set of similar images. For stronger effects, see the [3D carousel](/examples/3d-carousel) or the [viewfinder flip](/examples/viewfinder-flip).

## Demo

Eight photos in a loop. The current one is full size, and the ones beside it are smaller, turned and lighter.

<live-codes :code="examples.ActiveClassesExample" mode="result" />

## Parts and settings used

- [`carousel__slide--active`, `--prev`, `--next` and `--sliding`](/components/slide): the classes the CSS uses to style each photo by its place
- [`itemsToShow`](/config): 3.5, so there are photos on both sides of the current one
- [`wrapAround`](/config): keeps photos on both sides, also at the ends
- [`Navigation`](/components/navigation): the previous and next buttons
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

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

<live-codes :code="examples.ActiveClassesExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
