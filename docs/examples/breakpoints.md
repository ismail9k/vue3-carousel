# Breakpoints

A row that shows more photos when it has more room, from one to four.

## When to use it

Use it when the same carousel appears on phones and wide screens, or in both a sidebar and a full-width section.

## Demo

Eight photos in a box you can resize. Drag its bottom right corner: the number of photos changes at 300, 400 and 500 pixels.

<live-codes :code="examples.BreakpointsExample" mode="result" />

## Parts and settings used

- [`breakpoints`](/config): the settings to change from each minimum width
- [`breakpointMode: 'carousel'`](/config): measures the carousel instead of the window
- [`itemsToScroll`](/config): the photos in view, so Next shows new ones each time
- [`snapAlign: 'start'`](/config): lines the first photo up with the edge
- [`Navigation`](/components/navigation): the previous and next buttons
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a responsive photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/breakpoints.md
Use: Carousel and Slide with one photo per slide; itemsToShow 1, gap 8, snapAlign "start" and a fixed height of 200; breakpoints with breakpointMode "carousel" for 2 photos from 300px, 3 from 400px and 4 from 500px, each with itemsToScroll set to the same number; Navigation in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Choose the widths from the size its images need, and keep itemsToScroll in step with itemsToShow. Leave out the resizable box, which is only for the demo.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about.
Do not: write a resize listener, read the window width or render a different carousel per screen size, because breakpoints already does this.
Check: the number of photos changes at each width when the space around the carousel is resized; next shows new photos on every press; the previous button is disabled at the start and the next button at the end; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.BreakpointsExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
