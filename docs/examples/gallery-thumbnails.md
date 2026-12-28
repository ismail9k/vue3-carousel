# Gallery with Thumbnails

One large photo at a time, with a counter on it and a row of small pictures below to jump between photos.

## When to use it

Use it when people look through a set of images of one thing, such as a product, a home or a trip. For many separate items that lead to other pages, product cards fit better.

## Demo

Eight photos. Selecting a small picture opens its photo, and the row scrolls to keep the current one in view.

<live-codes :code="examples.GalleryThumbnailsExample" mode="result" height="520px" />

## Parts and settings used

- [`Thumbnails`](/components/thumbnails): the row of small pictures, placed after the carousel and connected with a template ref
- [`Counter`](/components/counter): the position as text, such as "3 / 8"
- [`Navigation`](/components/navigation): the previous and next buttons
- [`height`](/config): the same frame for every photo
- [`i18n`](/config#i18n): labels that say "photo" instead of "slide"

## Prompt

```text
Build a photo gallery with thumbnails in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/gallery-thumbnails.md
Use: Carousel and Slide with itemsToShow 1 and a fixed height for the large photo; Navigation and Counter in the addons slot; Thumbnails after the Carousel, connected with :carousel and a template ref, with a small image in its default slot.
Adapt: take the photos, their descriptions, sizes and colors from this project. Load a small version of each image for the thumbnails if the project has one.
Keep: every large photo has alt text that describes it; thumbnail images have an empty alt because their buttons are already labelled; the current thumbnail is clearly marked with more than a slight color change; photos are cropped or fitted the same way so the frame does not change size.
Do not: write your own thumbnail buttons, active state, scrolling or second carousel, because Thumbnails already does this; do not add autoplay, since people look at photos at their own pace.
Check: selecting a thumbnail opens its photo and updates the counter; going to the last photo with the next button scrolls the row, and the page itself does not move; every thumbnail can be reached and opened with the keyboard; at 375px wide the row scrolls and the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.GalleryThumbnailsExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
