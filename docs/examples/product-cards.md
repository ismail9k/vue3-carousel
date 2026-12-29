# Product Cards

A row of product cards that shows more cards on wider screens, with part of the next card in view.

## When to use it

Use it for products, articles or any list of similar cards that people browse at their own pace. For one large promotion at a time, a hero banner fits better.

## Demo

Eight products with an image, name and price. The number of cards follows the width of the carousel: 1.2, 2.5 or 4.

<live-codes :code="examples.ProductCardsExample" mode="result" height="360px" styles="body { margin: 0 }" />

## Parts and settings used

- [`Navigation`](/components/navigation): the previous and next buttons, for people who do not swipe
- [`itemsToShow`](/config): a fraction leaves part of the next card in view, which shows there is more
- [`breakpoints` and `breakpointMode`](/config): `'carousel'` counts cards from the carousel's own width, so it also works in a narrow column
- [`itemsToScroll`](/config): the whole cards in view, so Next shows new cards each time and stops as soon as the last one is visible
- [`snapAlign: 'start'`](/config) and [`gap`](/config): line the first card up with the page and space the rest
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a product card carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/product-cards.md
Use: Carousel and Slide with one card per slide; Navigation in the addons slot for previous and next buttons; itemsToShow 1.2 so the next card is partly visible; breakpoints with breakpointMode "carousel" for 2.5 cards from 600px and 4 from 960px, each with itemsToScroll set to the whole cards in view (2 and 4) so every press of Next shows new cards; snapAlign "start" and gap 16 to line the cards up.
Adapt: take the products, links, image sizes, colors and card markup from this project, and reuse its product card component if it has one. Change the breakpoint values if its cards need more room, and keep itemsToScroll in step with itemsToShow.
Keep: each card is one real link with its name and price as text, so people can open it in a new tab and reach it with the keyboard; the focus outline is visible and not cut off; images have a fixed aspect ratio so the page does not jump; ariaGallery in i18n says what the products are.
Do not: write your own scrolling, drag, resize listener or slide index math, and do not add autoplay or a loop. A shopper comparing prices needs the cards to stay still.
Check: at 375px wide one full card and part of the next are visible, and at 1280px four are; the previous button is disabled at the start and the next button as soon as the last card is in view; dragging a card with the mouse does not open its link, and clicking it does; Tab reaches every card and the row moves to show it; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.ProductCardsExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
