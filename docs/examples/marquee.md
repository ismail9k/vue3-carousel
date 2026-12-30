# Marquee

A strip of photos that glides past at a constant speed and never stops on one.

## When to use it

Use it for decoration, such as partner logos or a mood strip. When people need to look at or select an item, use a carousel that stops, such as [autoplay](/examples/autoplay).

## Demo

Eight photos, three at a time. The strip waits while the pointer is over it.

<live-codes :code="examples.MarqueeExample" mode="result" height="200px" />

## Parts and settings used

- [`marquee`](/config): moves the slides without stopping, in a seamless loop
- [`marqueeSpeed`](/config): the speed in pixels per second
- [`pauseAutoplayOnHover`](/config): stops the strip under the pointer
- [`itemsToShow`](/config), [`gap`](/config) and [`height`](/config): the size of each photo and the space between them
- [`i18n`](/config#i18n): names the strip for screen readers

## Prompt

```text
Build a continuously moving strip of images in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/marquee.md
Use: Carousel and Slide with one image per slide; marquee with marqueeSpeed 60 and pauseAutoplayOnHover; itemsToShow 3, gap 8 and a fixed height of 160; a prefers-reduced-motion rule that sets animation-play-state to paused on carousel__track, with a selector stronger than .carousel.is-marquee .carousel__track.
Adapt: take the images, their descriptions, sizes and colors from this project. For logos, use object-fit contain and a smaller height.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; nothing important appears only in the strip, because it has no buttons and cannot be dragged; the reduced motion rule stays.
Do not: write your own animation or copy the slides for the loop; do not add Navigation, Pagination, Autoplay or wrapAround, because they do nothing in a marquee.
Check: the strip moves at an even speed and the loop has no jump or gap; it stops under the pointer and goes on when the pointer leaves; with reduced motion turned on in the system it does not move; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.MarqueeExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
