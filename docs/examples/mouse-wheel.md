# Mouse Wheel

A row of photos that also moves with the mouse wheel or a trackpad.

## When to use it

Use it when the carousel is the main thing on the screen, such as a full-screen gallery. In the middle of a long page it stops the page from scrolling while the pointer is over it.

## Demo

Eight photos, two at a time, in a loop. Put the pointer on the row and turn the wheel.

<live-codes :code="examples.MouseWheelExample" mode="result" />

## Parts and settings used

- [`mouseWheel`](/config#wheel-options): moves one photo per turn of the wheel; its `ignoreCrossAxis` option leaves vertical scrolling to the page
- [`wrapAround`](/config): continues from the last photo to the first
- [`Navigation`](/components/navigation): the previous and next buttons, for people without a wheel
- [`Pagination`](/components/pagination): one marker per photo, to jump to it
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that moves with the mouse wheel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/mouse-wheel.md
Use: Carousel and Slide with one photo per slide; mouseWheel and wrapAround; itemsToShow 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation and Pagination in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. If the carousel is part of a page that scrolls, set mouseWheel to { ignoreCrossAxis: true }, so only sideways scrolling moves it.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the buttons stay, because not everyone has a wheel.
Do not: add your own wheel listener or throttle, because mouseWheel already does this.
Check: turning the wheel down over the row shows the next photo and turning it up the previous one; the page scrolls as usual when the pointer is outside the row; the buttons and markers work too; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.MouseWheelExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
