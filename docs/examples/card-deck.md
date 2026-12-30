# Card Deck

A pile of photos where the top card slides off to the side and goes back under the others.

## When to use it

Use it for a small set of images that people enjoy one at a time, such as trip photos or a portfolio. When people need to find or compare an item, product cards or a gallery with thumbnails fit better.

## Demo

Five photos in a loose pile. Drag the top card sideways or use the buttons; dragging right brings the previous photo back.

<live-codes :code="examples.CardDeckExample" mode="result" height="580px" />

## Parts and settings used

- [`slideEffect: 'fade'`](/config): puts every slide in the same place, so CSS can turn them into a pile
- [`wrapAround`](/config): the pile never ends
- [`v-model`](/components/carousel): the current slide, which gives each card its place in the pile
- [`drag`, `slide-start` and `slide-end`](/api/events): let the top card follow the pointer and tell which card moves
- [`Navigation`](/components/navigation) and [`Counter`](/components/counter): placed below the pile and connected with a template ref

The design is inspired by [Stacked Card Image Carousel](https://21st.dev/@kedhareswer/components/card-deck-carousel) by Kedhareswer Naidu.

## Prompt

```text
Build a card deck carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/card-deck.md
Use: Carousel and Slide with one card per slide, slideEffect "fade" and wrapAround so all slides share one place and loop, v-model for the current slide, and a fixed height; CSS on the slides for the pile, with z-index from each card's distance to the current slide and a small fixed tilt per card; the drag event for the top card's offset while the carousel has the is-dragging class; slide-start and slide-end to animate the one card that moves; Navigation and Counter below the pile, connected with :carousel and a template ref.
Adapt: take the images, titles, card size, corner radius, shadow and colors from this project. Three to eight cards look best.
Keep: every image has alt text that describes it; the copies made by wrapAround are hidden; the viewport overflow is visible and an outer element clips the moving card; card animations are off when the system asks for reduced motion.
Do not: write your own pointer, touch, keyboard or timer code, because Carousel already handles dragging, arrow keys and the loop; do not take the pile order from the active slide class, which changes in the middle of a drag.
Check: the next button sends the top card out to the side and under the pile, and the previous button brings it back; going from the last card to the first looks the same as any other step; the top card follows a drag and returns when let go early; arrow keys work when the carousel has focus; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.CardDeckExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
