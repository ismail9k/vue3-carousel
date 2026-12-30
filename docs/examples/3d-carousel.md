# 3D Carousel

A ring of photos that turns in 3D. Drag it to spin it, and select a photo to see it larger.

## When to use it

Use it for eight to fourteen photos when the look matters more than reading speed, such as a portfolio or an event page. When people need to study each photo, the [gallery with thumbnails](/examples/gallery-thumbnails) fits better.

## Demo

Twelve photos. The ring follows the pointer, settles on a photo when released, and has no end in either direction.

<live-codes :code="examples.ThreeDCarouselExample" mode="result" height="400px" />

## Parts and settings used

- [`slideEffect: 'fade'`](/config): stacks the slides in one place, so CSS can arrange them in a ring
- [`wrapAround`](/config): continues from the last photo to the first
- [`Navigation`](/components/navigation): the previous and next buttons
- [`@slide-start`](/api/events#slide-start) and [`@drag`](/api/events#drag): tell the CSS how far to turn the ring
- [`height`](/config): leaves room for the buttons below the ring

The ring itself is custom CSS, because no setting draws one. The carousel still handles dragging, the keyboard, the buttons and the current photo.

The design is inspired by [3D Carousel](https://21st.dev/@cult-ui/components/3d-carousel) by cult/ui.

## Prompt

```text
Build a 3D ring of photos in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/3d-carousel.md
Use: Carousel and Slide with one photo per slide; slideEffect "fade", wrapAround and a fixed height; Navigation in the addons slot; the ring CSS from the reference, turned by slide-start and drag; a native dialog for the large photo.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use eight to fourteen photos; the CSS works out the size of the ring from their number.
Keep: every photo has alt text that describes it and is a real button; the viewport is as wide as one photo, so dragging matches the turn; the turn is added up from slidingToIndex minus currentSlideIndex, so the ring does not spin back at the last photo; the reduced motion rule stays.
Do not: add an animation or 3D library, or write your own drag, keyboard or current photo logic, because the carousel already does this. The only custom transforms are the ones in the ring CSS.
Check: next on the last photo turns the ring one step forward, and previous on the first turns it one step back; a short drag settles back in place; selecting a photo opens it and Escape closes it; only the front photo can be reached with Tab; with reduced motion turned on in the system the ring does not animate; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.ThreeDCarouselExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
