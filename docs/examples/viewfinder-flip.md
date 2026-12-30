# Viewfinder Flip

A row of folded photos where the current one turns flat inside a fixed frame, like looking through a viewfinder.

## When to use it

Use it for a small set of square photos where the movement is part of the experience, such as a portfolio or a camera roll. When people need to see the photos in detail, the gallery with thumbnails fits better.

## Demo

Eight photos. Use the buttons, the dots or the arrow keys, drag the row, or select a folded photo to bring it into the frame. Inspired by the [3D Flip Image Carousel](https://21st.dev/@kedhareswer/components/viewfinder-flip-carousel) for React by Kedhareswer Naidu.

<live-codes :code="examples.ViewfinderFlipExample" mode="result" height="440px" />

## Parts and settings used

- [`Navigation`](/components/navigation) and [`Pagination`](/components/pagination): the controls, placed together in one bar
- [`v-model`](/config): starts on the fourth photo and moves to a folded photo when it is selected
- [`transition` and `transitionEasing`](/config): shared by the row and the flip, so both move together
- [`height`](/config): leaves room for the folded photos and the controls
- `carousel__slide--active`: the class the CSS uses to fold the photos before and after the current one

## Prompt

```text
Build a 3D flip photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/viewfinder-flip.md
Use: Carousel and Slide with the default itemsToShow of 1 and a fixed height; CSS that makes .carousel__viewport as wide as one step (70px) with visible overflow, while the carousel itself clips; a --side variable set to -1, 0 or 1 from .carousel__slide--active and its following siblings to fold each photo; Navigation and Pagination in the addons slot, next to an empty frame element; v-model to open a folded photo when it is selected.
Adapt: take the photos, their descriptions, sizes and colors from this project. Change the step and the room around the current photo together with the photo size.
Keep: every photo has alt text that describes it; the frame is hidden from screen readers and lets clicks through; the flip uses the carousel's own transition duration and easing; with reduced motion turned on nothing animates.
Do not: put a transform or a width on .carousel__slide or .carousel__track, because the carousel sets them; do not write key, swipe or drag handlers; do not turn on wrapAround, because the copied slides would replay the flip.
Check: the first and the last photo both stop inside the frame; photos closer to the frame cover the ones further away on both sides; dragging, the arrow keys, the dots and selecting a folded photo all work; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.ViewfinderFlipExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
