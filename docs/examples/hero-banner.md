# Hero Banner

A large banner at the top of a page that fades between a few messages, with a pause button and a position bar.

## When to use it

Use it for two to five messages that each deserve the full width. When people need to compare items side by side, product cards fit better.

## Demo

Three banners with a heading, text and a link. They change every six seconds, wait while the pointer or keyboard focus is on them, and can be paused.

<live-codes :code="examples.HeroBannerExample" mode="result" height="440px" />

## Parts and settings used

- [`Autoplay`](/components/autoplay): advances the banners and gives people a button to pause them
- [`Progress`](/components/progress): shows which banner is current, not the time left
- [`Navigation`](/components/navigation): the previous and next buttons
- [`slideEffect: 'fade'`](/config): changes the banner in place, which suits a full-width image
- [`wrapAround`](/config): continues from the last banner to the first; without it `Autoplay` pauses at the last one
- [`height`](/config): keeps the page still while images load

## Prompt

```text
Build a hero banner in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/hero-banner.md
Use: Carousel and Slide with one banner per slide; slideEffect "fade" and wrapAround so the banners change in place and continue from the start; a fixed height so the page does not jump; in the addons slot, Autoplay with a delay of 6000 for the timer and pause button, Progress for the position, and Navigation for previous and next.
Adapt: take the messages, links, images, fonts, colors and button styles from this project. Raise the delay if a banner takes longer than six seconds to read.
Keep: the heading, text and link are real HTML over the image, not part of it; text has at least 4.5:1 contrast on every image, for example with a dark layer between them; the pause button stays visible and does not cover the text at 375px wide; ariaGallery in i18n says what the banners are about.
Do not: write a timer, a hover listener or fade CSS, and do not set the carousel's autoplay prop, because the Autoplay part replaces it.
Check: the banner changes after six seconds and goes from the last one to the first; it waits while the pointer is over it or a link in it has keyboard focus; the pause button stops it and its label changes to "Play automatic slides"; with reduced motion turned on in the system it starts paused; at 375px wide nothing overlaps; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.HeroBannerExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
