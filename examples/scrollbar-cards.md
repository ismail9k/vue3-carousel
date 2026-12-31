# Scrollbar Cards

A row of story cards with a slim scrollbar below it, and the buttons above on the right.

## When to use it

Use it for articles, collections or categories that people browse sideways, where a scrollbar shows how much is left. It has no loop, and the cards cannot be dragged with a mouse; when you need mouse drag, [card shelves](https://vue3-carousel.ismail9k.com/examples/card-shelves.md) fit better.

## Demo

Eight stories. Point at the row to see the scrollbar, then drag it, swipe, scroll sideways or use the buttons.

## Parts and settings used

- [`nativeCss`](https://vue3-carousel.ismail9k.com/config.md#native-css-mode): lets the browser scroll and snap the row, so the scrollbar is the browser's own; the carousel hides it by default and the example's CSS shows it again
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, placed above the row
- [`breakpoints` and `breakpointMode`](https://vue3-carousel.ismail9k.com/config.md): `'carousel'` counts cards from the row's own width
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md) and [`itemsToScroll`](https://vue3-carousel.ismail9k.com/config.md): whole cards on wide rows, and Next shows new ones each time
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md) and [`gap`](https://vue3-carousel.ismail9k.com/config.md): line the first card up with the heading and space the rest
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the row and its buttons for screen readers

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

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  // The browser scrolls the row, so its own scrollbar can be shown
  nativeCss: true,
  itemsToShow: 1.2,
  gap: 12,
  snapAlign: 'start',
  breakpointMode: 'carousel',
  breakpoints: {
    560: { itemsToShow: 2, itemsToScroll: 2 },
    900: { itemsToShow: 3, itemsToScroll: 3 },
  },
  i18n: {
    ariaGallery: 'Stories from the trail',
    ariaNextSlide: 'Next stories',
    ariaPreviousSlide: 'Previous stories',
  },
}

const stories = [
  { id: 1036, title: 'A Camp in the Snow', text: 'Three nights above the tree line.' },
  { id: 1016, title: 'Canyon Light', text: 'Why the best hour is the last one.' },
  { id: 1015, title: 'Down the Fjord', text: 'Forty kilometers by paddle.' },
  { id: 58, title: 'The Last Keeper', text: 'A lighthouse and its long winter.' },
  { id: 1039, title: 'Finding Water', text: 'Follow the valley, then the sound.' },
  { id: 76, title: 'Across by Bicycle', text: 'One gear, two borders, no map.' },
  { id: 1018, title: 'Above the Clouds', text: 'A ridge walk for clear mornings.' },
  { id: 49, title: 'The White Village', text: 'Where the island path ends.' },
].map((story) => ({
  ...story,
  url: `#story-${story.id}`,
  image: `https://picsum.photos/id/${story.id}/720/480`,
}))
</script>

<template>
  <section class="stories">
    <h2>Stories from the Trail</h2>
    <p>Meet the people and places behind the routes.</p>

    <Carousel v-bind="settings">
      <Slide v-for="story in stories" :key="story.id">
        <a :href="story.url" class="story">
          <!-- Empty alt: the title is right below -->
          <img :src="story.image" alt="" width="720" height="480" />
          <strong>{{ story.title }}</strong>
          <span>{{ story.text }}</span>
        </a>
      </Slide>

      <template #addons>
        <Navigation />
      </template>
    </Carousel>
  </section>
</template>

<style>
.stories {
  --vc-nav-background: #e5e5e5;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #111;
  --vc-nav-color-hover: #111;
  --vc-nav-height: 44px;
  --vc-nav-width: 44px;
  --scrollbar-color: transparent;
  background: #fff;
  color: #111;
  font-family: system-ui, sans-serif;
  padding: 24px;
}

.stories h2 {
  border: 0;
  font-size: 28px;
  line-height: 1.2;
  margin: 0;
  padding: 0;
}

.stories p {
  line-height: 1.5;
  margin: 8px 0 72px;
}

/* Above the cards, at the end of the row */
.stories .carousel__prev,
.stories .carousel__next {
  inset-block: auto calc(100% + 14px);
  inset-inline: auto 0;
  transform: none;
}

.stories .carousel__prev {
  inset-inline-end: 52px;
}

.stories .carousel__slide {
  align-items: stretch;
}

.story {
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 4px;
  line-height: 1.4;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.story img {
  aspect-ratio: 3 / 2;
  display: block;
  height: auto;
  margin-bottom: 12px;
  object-fit: cover;
  width: 100%;
}

.story strong {
  font-size: 18px;
  font-weight: 500;
}

.story span {
  font-size: 14px;
}

.story:focus-visible {
  outline: 3px solid #111;
  /* Inside the card, because the row cuts what is outside it */
  outline-offset: -3px;
}

/* The scrollbar shows while the row is in use. Touch screens have no hover, so not hidden there */
.stories:hover,
.stories:focus-within {
  --scrollbar-color: #707072;
}

@media (hover: none) {
  .stories {
    --scrollbar-color: #707072;
  }
}

/* The carousel hides the scrollbar in native mode */
.stories .carousel.is-native .carousel__viewport {
  padding-bottom: 24px;
  scrollbar-width: auto;
}

.stories .carousel__viewport::-webkit-scrollbar {
  height: 14px;
}

/* A transparent border keeps the thumb slim but easy to grab */
.stories .carousel__viewport::-webkit-scrollbar-thumb {
  background: var(--scrollbar-color) padding-box;
  border: 4px solid transparent;
  border-radius: 7px;
}

/* Firefox. Elsewhere these would turn the styles above off */
@supports not selector(::-webkit-scrollbar) {
  .stories .carousel.is-native .carousel__viewport {
    scrollbar-color: var(--scrollbar-color) transparent;
    scrollbar-width: thin;
  }
}
</style>
```
