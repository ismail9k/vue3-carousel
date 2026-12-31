# Scrollbar Cards

A row of story cards with a slim scrollbar below it, and the buttons above on the right.

## When to use it

Use it for articles, collections or categories that people browse sideways, where a scrollbar shows how much is left. It has no loop, and the cards cannot be dragged with a mouse; when you need mouse drag, [card shelves](/examples/card-shelves) fit better.

## Demo

Eight stories. Point at the row to see the scrollbar, then drag it, swipe, scroll sideways or use the buttons.

<live-codes :code="examples.ScrollbarCardsExample" mode="result" height="560px" />

## Parts and settings used

- [`nativeCss`](/config#native-css-mode): lets the browser scroll and snap the row, so the scrollbar is the browser's own; the carousel hides it by default and the example's CSS shows it again
- [`Navigation`](/components/navigation): the previous and next buttons, placed above the row
- [`breakpoints` and `breakpointMode`](/config): `'carousel'` counts cards from the row's own width
- [`itemsToShow`](/config) and [`itemsToScroll`](/config): whole cards on wide rows, and Next shows new ones each time
- [`snapAlign: 'start'`](/config) and [`gap`](/config): line the first card up with the heading and space the rest
- [`i18n`](/config#i18n): names the row and its buttons for screen readers

The design is inspired by the story row on [Nike](https://www.nike.com/tr/).

## Prompt

```text
Build a row of cards with a visible scrollbar in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/scrollbar-cards.md
Use: Carousel and Slide for each card with nativeCss true; itemsToShow 1.2, gap 12 and snapAlign "start"; breakpoints with breakpointMode "carousel" for 2 cards from 560px and 3 from 900px, each with the same itemsToScroll; Navigation in the addons slot, placed above the row at its end; CSS that sets scrollbar-width auto on .carousel.is-native .carousel__viewport, styles ::-webkit-scrollbar and its thumb, and uses scrollbar-color only where ::-webkit-scrollbar is not supported, because it turns those styles off.
Adapt: take the cards, links, headings and colors from this project, and reuse its card components if it has them. Give the scrollbar thumb a color that stands out from the background.
Keep: each card is one real link with its title as text; images have a fixed aspect ratio so the page does not jump; the scrollbar shows on hover and on keyboard focus, and is not hidden behind hover on touch screens, where some browsers show it only while scrolling; the focus outline is visible; ariaGallery in i18n says what the cards are about.
Do not: build a scrollbar from elements or write scroll, drag or snap code; do not set wrapAround, slideEffect "fade", mouseDrag or mouseWheel, because they are off in this mode.
Check: dragging the scrollbar moves the row and it settles on a card; the buttons move the row and the scrollbar follows; the previous button is disabled at the start and the next button at the end; the row does not change height when the scrollbar appears; Tab reaches every card; at 375px wide one full card and part of the next are visible and the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.ScrollbarCardsExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
