# Synced Carousels

A large photo and a row of small ones, built from two carousels that move together.

## When to use it

Use it when both carousels need their own settings, such as an endless row. For a plain row of small pictures, the [gallery with thumbnails](/examples/gallery-thumbnails) is simpler and needs one carousel.

## Demo

Eight photos. Select, drag or step through the small ones, and the large photo fades to match.

<live-codes :code="examples.GalleryExample" mode="result" height="455px" />

## Parts and settings used

- [`v-model`](/config): the same value on both carousels keeps them on the same photo
- [`slideEffect: 'fade'`](/config): changes the large photo in place
- [`wrapAround`](/config): makes the row of small photos endless
- [`mouseDrag` and `touchDrag`](/config): off for the large photo, so only the row is dragged
- [`Navigation`](/components/navigation): the previous and next buttons, on the row
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo gallery from two synced carousels in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/synced-carousels.md
Use: two Carousels with the same photos and the same v-model; the large one with itemsToShow 1, slideEffect "fade", wrapAround, a height of 320, and mouseDrag and touchDrag off; the row with itemsToShow 5, gap 8, wrapAround, a height of 80 and Navigation in the addons slot; a button in each slide of the row that sets the shared value to its index; the carousel__slide--active class to mark the current one.
Adapt: take the photos, their descriptions, sizes and colors from this project. Load small versions of the images for the row if the project has them.
Keep: every large photo has alt text that describes it; the images in the row have an empty alt because their buttons are labelled; the current one is marked with more than a slight color change; ariaGallery in i18n is different for each carousel.
Do not: copy the index between the carousels with watchers or events, because the shared v-model already does this.
Check: selecting a small photo opens it; dragging the row or using its buttons changes the large photo; going from the last photo to the first works without a jump; the current small photo is clearly marked and can be opened with the keyboard; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.GalleryExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
