# Custom Navigation

One photo at a time, moved by your own buttons and a list to choose from.

## When to use it

Use it when the controls must be part of your own layout or use your own button component. To change only the icons or colors, the [Navigation](/components/navigation) slots and variables are simpler.

## Demo

Eight photos. The controls are regular HTML below the carousel.

<live-codes :code="examples.CustomNavigationExample" mode="result" height="280px" />

## Parts and settings used

- [`next()` and `prev()`](/api/methods): called on the carousel through a template ref
- [`v-model`](/config): the current photo, shared with the list and used to disable the buttons at the ends
- [`height`](/config): keeps the page still while images load
- [`i18n`](/config#i18n): names the carousel for screen readers

## Prompt

```text
Build a photo carousel with its own controls in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/custom-navigation.md
Use: Carousel and Slide with itemsToShow 1 and a fixed height of 200; a template ref on the Carousel to call next() and prev() from two buttons; v-model for the current photo, shared with a select element that jumps to any photo.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use its own button and select components if it has them.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the controls are real buttons with text or an aria-label; the previous button is disabled on the first photo and the next button on the last.
Do not: add Navigation as well, move the track yourself or keep a second copy of the current index.
Check: both buttons move one photo; choosing a number opens that photo; dragging the photo updates the number; the buttons are disabled at the ends; everything works with the keyboard; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.CustomNavigationExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
