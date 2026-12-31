# Autoplay

A row of photos that moves on by itself, with a button to pause it.

## When to use it

Use it for photos that people can miss without losing anything. For large messages with text and links, a [hero banner](/examples/hero-banner) fits better.

## Demo

Eight photos, two at a time. The row moves every four seconds, waits while the pointer or keyboard focus is on it, and can be paused.

<live-codes :code="examples.AutoplayExample" mode="result" />

## Parts and settings used

- [`Autoplay`](/components/autoplay): the timer and the pause button; use it instead of the `autoplay` setting, which has no button
- [`wrapAround`](/config): continues from the last photo to the first; without it `Autoplay` pauses at the last one
- [`Navigation`](/components/navigation): the previous and next buttons
- [`height`](/config): keeps the page still while images load
- [`i18n`](/config#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a photo carousel that moves by itself in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/autoplay.md
Use: Carousel and Slide with one photo per slide; itemsToShow 2, gap 8, snapAlign "start", wrapAround and a fixed height of 200; in the addons slot, Autoplay with a delay of 4000 for the timer and pause button, and Navigation for previous and next.
Adapt: take the photos, their descriptions, sizes and colors from this project. Raise the delay if the slides have text to read.
Keep: every image has alt text that describes it; ariaGallery in i18n says what the photos are about; the pause button stays visible and does not cover anything important.
Do not: write a timer or a hover listener, and do not set the carousel's autoplay prop, because the Autoplay part replaces it.
Check: the row moves after four seconds and continues from the last photo to the first; it waits while the pointer is over it; the pause button stops it and its label changes to "Play automatic slides"; with reduced motion turned on in the system it starts paused; at 375px wide the page has no sideways scroll; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.AutoplayExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
