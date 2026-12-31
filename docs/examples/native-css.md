# Native CSS

A row of photos scrolled by the browser itself, with buttons and markers drawn in CSS where the browser supports them.

## When to use it

Use it when the browser's own scrolling feel matters most, especially on touch screens. It has no loop, fade or mouse drag; when you need those, start from the [basic](/examples/basic) example.

## Demo

Eight photos, with part of the third in view. Swipe, scroll sideways or use the buttons.

<live-codes :code="examples.NativeCssExample" mode="result" />

## Parts and settings used

- [`nativeCss`](/config#native-css-mode): lets the browser scroll and snap; `navigation` and `pagination` ask it to draw the [controls](/config#css-only-controls)
- [`Navigation`](/components/navigation) and [`Pagination`](/components/pagination): the fallback, hidden where the browser draws its own
- [`itemsToShow`](/config): a fraction leaves part of the next photo in view, which shows there is more
- [`snapAlign: 'start'`](/config): lines photos up with the edge
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that uses native browser scrolling in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/native-css.md
Use: Carousel and Slide with one photo per slide; nativeCss with navigation and pagination set to true; itemsToShow 2.5, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination in the addons slot as the fallback for browsers without CSS scroll buttons.
Adapt: take the photos, their descriptions, sizes and colors from this project. Style both kinds of controls with the --vc-nav and --vc-pgn variables.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; Navigation and Pagination stay in the addons slot, even if they are hidden in your browser.
Do not: set wrapAround, slideEffect "fade", mouseDrag or mouseWheel, because they are off in this mode; do not write scroll or snap code.
Check: swiping or scrolling sideways moves the row and it settles on a photo; only one set of buttons and markers is visible; the buttons and markers move the row; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.NativeCssExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
