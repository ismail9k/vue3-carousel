# Wrap Around

A row of photos that continues from the last one to the first, in both directions.

## When to use it

Use it when the order does not matter and people can start anywhere. When people need to know where a list ends, such as search results, leave the loop off.

## Demo

Eight photos, two at a time. Go back from the first photo to reach the last one.

<live-codes :code="examples.WrapAroundExample" mode="result" />

## Parts and settings used

- [`wrapAround`](/config): makes the row endless; the carousel copies slides at both ends, so there is no gap
- [`Navigation`](/components/navigation): the previous and next buttons
- [`itemsToShow`](/config) and [`gap`](/config): two photos in view with a small space between them
- [`height`](/config): keeps the page still while images load
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build an endless photo carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/wrap-around.md
Use: Carousel and Slide with one photo per slide; wrapAround for the loop; itemsToShow 2, gap 8, snapAlign "start" and a fixed height of 200; Navigation in the addons slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Use more photos than itemsToShow, so the same photo is not in view twice.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about.
Do not: copy slides, reset the position or write index math for the loop, because wrapAround already does this.
Check: next on the last photo shows the first one and previous on the first shows the last, both without a jump or a gap; neither button is ever disabled; dragging past the end works the same way; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.WrapAroundExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
