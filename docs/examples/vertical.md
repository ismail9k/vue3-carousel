# Vertical

Photos stacked in a column that moves up and down.

## When to use it

Use it in a tall, narrow space, such as beside a product or an article. On a phone a vertical drag can get in the way of scrolling the page, so a horizontal row often fits better there.

## Demo

Eight photos, two at a time, in an endless column. Drag it up or down or use the buttons and markers.

<live-codes :code="examples.VerticalExample" mode="result" height="475px" />

## Parts and settings used

- [`dir: 'ttb'`](/config): moves the slides from top to bottom
- [`height`](/config): required for a vertical carousel, because it sets how much is in view
- [`wrapAround`](/config): continues from the last photo to the first
- [`Navigation`](/components/navigation): the previous and next buttons, placed at the top and bottom
- [`Pagination`](/components/pagination): one marker per photo, to jump to it, placed at the side
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a vertical photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/vertical.md
Use: Carousel and Slide with one photo per slide; dir "ttb" and a height of 400, which a vertical carousel needs; itemsToShow 2, gap 8, snapAlign "start" and wrapAround; Navigation and Pagination in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Set the height from the space it has on the page.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; there is room beside the carousel on small screens, so people can still scroll the page.
Do not: rotate a horizontal carousel with CSS, or write your own drag or scroll handling.
Check: the photos move up and down and two are in view; the buttons are at the top and bottom and the markers at the side; the up and down arrow keys work when the carousel has focus; next on the last photo continues with the first; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.VerticalExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
