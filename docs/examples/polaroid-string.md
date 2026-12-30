# Polaroids on a String

Instant photos pegged to a sagging string that slide along it and swing as you drag.

## When to use it

Use it for a small set of photos where the mood matters, such as a trip, an event or an about page. When people need to see each photo large or find one quickly, a gallery with thumbnails fits better.

## Demo

Six photos in a loop. Drag them, use the buttons or select a photo at the side: they follow the curve of the string and swing with the speed.

<live-codes :code="examples.PolaroidStringExample" mode="result" height="500px" />

## Parts and settings used

- [`Navigation`](/components/navigation) and [`Counter`](/components/counter): placed below the carousel and connected with a template ref
- [`wrapAround`](/config): keeps the current photo in the middle of the string, with photos on both sides
- [`itemsToShow`](/config) with [`breakpoints` and `breakpointMode`](/config): how many photos hang in view, from the carousel's own width
- [`drag`](/api/events) event and the browser's `transitionrun` event: start the frame loop, which stops when the photos are still
- [`i18n`](/config#i18n): labels that say "photo" instead of "slide"

The look is inspired by [Hanging Polaroid Image Carousel](https://21st.dev/@kedhareswer/components/polaroid-line-carousel) by Kedhareswer Naidu, a React component.

## Prompt

```text
Build a carousel of polaroid photos hanging on a string in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/polaroid-string.md
Use: Carousel and Slide with wrapAround and itemsToShow 1.5, more from breakpoints with breakpointMode "carousel"; an SVG curve behind the carousel for the string; one requestAnimationFrame function that reads where each slide is and sets its drop and scale, plus one swing angle for all, as CSS variables; Navigation and Counter below the Carousel, connected with :carousel and a template ref.
Adapt: take the photos, titles, descriptions, colors and fonts from this project. Change how far the string sags in one place, so the curve and the photos stay together.
Keep: every photo has alt text that describes it; the frame loop starts on drag, transitionrun and resize, and stops when the photos are still; the swing is off for people who prefer reduced motion; the transform goes on the photo inside the slide, never on the slide or the track.
Do not: write your own dragging, sliding, looping or index math, because the Carousel already does this; do not add an animation library; do not add autoplay, since people look at photos at their own pace.
Check: each peg stays on the string while dragging and after resizing; photos swing and then come to rest; going past the last photo continues without a jump; selecting a photo at the side brings it to the middle, and dragging does not; the arrow keys work when the carousel has focus; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.PolaroidStringExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
