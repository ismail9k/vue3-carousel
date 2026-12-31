# Card Shelves

Rows of cards that line up with the page and run off its edge, each with a link to the full list and the buttons below.

## When to use it

Use it on a home page to preview several lists, such as events, videos or articles, one row each. For a single list inside a narrow column, product cards fit better.

## Demo

Two shelves with the same settings: seven events as text cards and seven videos with a picture. Drag a row or use its buttons.

<live-codes :code="examples.CardShelvesExample" mode="result" height="760px" />

## Parts and settings used

- [`Navigation`](/components/navigation): the previous and next buttons, placed below the row next to the link
- [`itemsToShow`](/config): a fraction leaves part of the next card in view, which shows there is more
- [`breakpoints` and `breakpointMode`](/config): `'carousel'` counts cards from the row's own width
- [`itemsToScroll`](/config): the whole cards in view, so Next shows new cards each time and stops as soon as the last one is visible
- [`snapAlign: 'start'`](/config) and [`gap`](/config): line the first card up with the heading and space the rest
- [`i18n`](/config#i18n): names each row and its buttons for screen readers, so the two rows are easy to tell apart

The design is inspired by the event and video rows on [Apple Developer](https://developer.apple.com/).

## Prompt

```text
Build shelves of cards in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/card-shelves.md
Use: one Carousel per shelf with Slide for each card, all sharing one settings object; itemsToShow 1.2, gap 16 and snapAlign "start"; breakpoints with breakpointMode "carousel" for 2.4 cards from 560px and 3.7 from 900px, each with itemsToScroll set to the whole cards in view (2 and 3); in the addons slot, a row below the cards with a link to the full list on one side and Navigation on the other; overflow visible on the carousel__viewport class and overflow clip on a full-width wrapper, so cards run to the edge of the page; not overflow hidden, because keyboard focus could scroll the wrapper.
Adapt: take the lists, links, headings, colors and card markup from this project, and reuse its card components if it has them. Match the width of the shelf to the page's content column.
Keep: each card is one real link with its title as text; cards in one row have the same height; images have a fixed aspect ratio so the page does not jump; the focus outline is visible; ariaGallery, ariaNextSlide and ariaPreviousSlide in i18n are different for every shelf.
Do not: write your own scrolling, drag, resize listener or slide index math, and do not add autoplay or a loop, because people compare the cards at their own pace.
Check: the first card lines up with the heading, and cards reach the edge of the page without a horizontal scrollbar; the previous button is disabled at the start and the next button as soon as the last card is in view; the buttons of one shelf do not move the other; dragging a card with the mouse does not open its link, and clicking it does; Tab reaches every card, and the headings stay in place while the row moves; at 375px wide one full card and part of the next are visible; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.CardShelvesExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
