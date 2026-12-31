# Spotlight Gallery

One large card in the middle with part of the next and previous cards on both sides. Dots below show the position, and the current one fills up until the gallery moves on.

## When to use it

Use it at the top of a page for three to seven stories that lead to other pages. When each message needs the full width, a hero banner fits better.

## Demo

Five stories with a photo, text and a link. They change every six seconds, wait while the pointer or keyboard focus is on them, and can be paused.

<live-codes :code="examples.SpotlightGalleryExample" mode="result" height="520px" />

## Parts and settings used

- [`Autoplay`](/components/autoplay): moves to the next story and gives people a button to pause
- [`Pagination`](/components/pagination): the dots; CSS stretches the current one and fills it while the timer runs
- [`itemsToShow`](/config): a little more than one, so the cards on both sides stay in view
- [`breakpoints` and `breakpointMode`](/config): show more of the side cards when the carousel is wider
- [`wrapAround`](/config): continues from the last story to the first, so there is always a card on both sides
- [`transition` and `transitionEasing`](/config): a slower move that suits a large card

The design is inspired by the gallery on [Apple Developer](https://developer.apple.com/).

## Prompt

```text
Build a spotlight gallery in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/spotlight-gallery.md
Use: Carousel and Slide with one card per slide; itemsToShow 1.15 with breakpointMode "carousel" for 1.3 from 600px and 1.8 from 1200px, so part of the side cards is visible; wrapAround; in the addons slot, one centered row below the cards with Pagination for the dots and Autoplay with a delay of 6000 for the timer and pause button; a CSS animation as long as the delay that fills the current dot only while the button has the carousel__autoplay--playing class and not carousel__autoplay--holding.
Adapt: take the stories, links, images, fonts, colors and button styles from this project. Raise the delay if a card takes longer than six seconds to read, and keep the fill animation equal to it. Use at least three cards.
Keep: the title, text and link are real HTML over the image, not part of it; text on the current card has at least 4.5:1 contrast on every image, for example with a dark gradient behind it; each dot has a press area of at least 24 by 24 pixels, even if the dot looks smaller; ariaGallery in i18n says what the stories are about.
Do not: write a timer, a hover listener or your own dots, and do not set the carousel's autoplay prop, because the Autoplay part replaces it.
Check: the current card is centered with a part of a card on both sides, also on the first and last story; the dot is full when the gallery moves on; with the pointer over a card the gallery waits, and the fill starts again when the pointer leaves; the pause button stops it and its label changes to "Play automatic slides"; with reduced motion turned on in the system it starts paused; at 375px wide the text and link fit inside the card; the console has no errors or warnings.
```

## Code

<live-codes :code="examples.SpotlightGalleryExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
