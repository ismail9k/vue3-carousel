# Basic

A row of photos with buttons and markers, using only a few settings.

## When to use it

Use it as a starting point for any small set of images. For cards with text and links, [product cards](/examples/product-cards) fit better.

## Demo

Eight photos, two at a time. Drag the row or use the buttons and markers.

<live-codes :code="examples.BasicExample" mode="result" />

## Parts and settings used

- [`Navigation`](/components/navigation): the previous and next buttons
- [`Pagination`](/components/pagination): one marker for every two photos, because of `paginate-by-items-to-show`
- [`itemsToShow`](/config) and [`gap`](/config): two photos in view with a small space between them
- [`itemsToScroll`](/config): two as well, so Next shows new photos each time
- [`snapAlign: 'start'`](/config): lines the first photo up with the edge
- [`height`](/config): keeps the page still while images load
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a simple photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/basic.md
Use: Carousel and Slide with one photo per slide; itemsToShow 2 with itemsToScroll 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination with paginate-by-items-to-show in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Change itemsToShow and the height to suit the images, and keep itemsToScroll in step with itemsToShow.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the buttons and markers stay visible on light and dark photos.
Do not: write your own scrolling, drag or slide index math, and do not add autoplay or a loop unless the project needs one.
Check: two whole photos are in view, and next shows two new ones; the buttons, the markers, dragging and the arrow keys all move the row; the previous button is disabled at the start and the next button at the end; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.BasicExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
