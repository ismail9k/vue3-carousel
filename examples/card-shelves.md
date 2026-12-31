# Card Shelves

Rows of cards that line up with the page and run off its edge, each with a link to the full list and the buttons below.

## When to use it

Use it on a home page to preview several lists, such as events, videos or articles, one row each. For a single list inside a narrow column, product cards fit better.

## Demo

Two shelves with the same settings: seven events as text cards and seven videos with a picture. Drag a row or use its buttons.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, placed below the row next to the link
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md): a fraction leaves part of the next card in view, which shows there is more
- [`breakpoints` and `breakpointMode`](https://vue3-carousel.ismail9k.com/config.md): `'carousel'` counts cards from the row's own width
- [`itemsToScroll`](https://vue3-carousel.ismail9k.com/config.md): the whole cards in view, so Next shows new cards each time and stops as soon as the last one is visible
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md) and [`gap`](https://vue3-carousel.ismail9k.com/config.md): line the first card up with the heading and space the rest
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names each row and its buttons for screen readers, so the two rows are easy to tell apart

The design is inspired by the event and video rows on [Apple Developer](https://developer.apple.com/).

## Prompt

```text
Build shelves of cards in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/card-shelves.md
Use: one Carousel per shelf with Slide for each card, all sharing one settings object; itemsToShow 1.2, gap 16 and snapAlign "start"; breakpoints with breakpointMode "carousel" for 2.4 cards from 560px and 3.7 from 900px, each with itemsToScroll set to the whole cards in view (2 and 3); in the addons slot, a row below the cards with a link to the full list on one side and Navigation on the other; overflow visible on the carousel__viewport class and overflow clip on a full-width wrapper, so cards run to the edge of the page; not overflow hidden, because keyboard focus could scroll the wrapper.
Adapt: take the lists, links, headings, colors and card markup from this project, and reuse its card components if it has them. Match the width of the shelf to the page's content column.
Keep: each card is one real link with its title as text; cards in one row have the same height; images have a fixed aspect ratio so the page does not jump; the focus outline is visible; ariaGallery, ariaNextSlide and ariaPreviousSlide in i18n are different for every shelf.
Do not: write your own scrolling, drag, resize listener or slide index math, and do not add autoplay or a loop, because people compare the cards at their own pace.
Check: the first card lines up with the heading, and cards reach the edge of the page without a horizontal scrollbar; the previous button is disabled at the start and the next button as soon as the last card is in view; the buttons of one shelf do not move the other; dragging a card with the mouse does not open its link, and clicking it does; Tab reaches every card, and the headings stay in place while the row moves; at 375px wide one full card and part of the next are visible; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

const settings = {
  itemsToShow: 1.2,
  gap: 16,
  snapAlign: 'start',
  breakpointMode: 'carousel',
  // Scrolling by whole cards in view makes Next stop as soon as the last one shows
  breakpoints: {
    560: { itemsToShow: 2.4, itemsToScroll: 2 },
    900: { itemsToShow: 3.7, itemsToScroll: 3 },
  },
}

const eventSettings = {
  ...settings,
  i18n: {
    ariaGallery: 'Upcoming events',
    ariaNextSlide: 'Next events',
    ariaPreviousSlide: 'Previous events',
  },
}

const videoSettings = {
  ...settings,
  i18n: {
    ariaGallery: 'Latest videos',
    ariaNextSlide: 'Next videos',
    ariaPreviousSlide: 'Previous videos',
  },
}

const events = [
  { title: 'Read a trail map', place: 'Online', date: 'March 4', seats: 'Open' },
  { title: 'Pack for three days', place: 'Bergen', date: 'March 9', seats: '6 left' },
  { title: 'Night photography', place: 'Bergen', date: 'March 12', seats: '2 left' },
  { title: 'First aid outdoors', place: 'Online', date: 'March 18', seats: 'Open' },
  { title: 'Cook on one burner', place: 'Oslo', date: 'March 21', seats: '9 left' },
  { title: 'Plan a family hike', place: 'Online', date: 'March 27', seats: 'Open' },
  { title: 'Repair your own gear', place: 'Oslo', date: 'April 2', seats: '4 left' },
].map((event, index) => ({ ...event, url: `#event-${index + 1}` }))

const videos = [
  { id: 1036, title: 'Setting up a winter camp', length: '12 min' },
  { id: 1016, title: 'Light and shadow in the canyon', length: '8 min' },
  { id: 1015, title: 'Paddling the fjord, part one', length: '21 min' },
  { id: 58, title: 'The last lighthouse keeper', length: '15 min' },
  { id: 1039, title: 'Finding water in the forest', length: '9 min' },
  { id: 76, title: 'Across the country by bicycle', length: '18 min' },
  { id: 1018, title: 'Walking above the clouds', length: '11 min' },
].map((video) => ({
  ...video,
  url: `#video-${video.id}`,
  image: `https://picsum.photos/id/${video.id}/640/360`,
}))
</script>

<template>
  <div class="shelves">
    <section class="shelf">
      <h2>Join an event</h2>
      <Carousel v-bind="eventSettings">
        <Slide v-for="event in events" :key="event.url">
          <a :href="event.url" class="shelf__card shelf__event">
            <strong>{{ event.title }}</strong>
            <span class="shelf__muted">{{ event.place }}</span>
            <span class="shelf__date">
              <span class="shelf__badge">{{ event.seats }}</span>
              {{ event.date }}
            </span>
          </a>
        </Slide>

        <template #addons>
          <div class="shelf__footer">
            <a href="#events">View all events</a>
            <Navigation />
          </div>
        </template>
      </Carousel>
    </section>

    <section class="shelf">
      <h2>Latest videos</h2>
      <Carousel v-bind="videoSettings">
        <Slide v-for="video in videos" :key="video.id">
          <a :href="video.url" class="shelf__card">
            <!-- Empty alt: the title is right below -->
            <img :src="video.image" alt="" width="640" height="360" />
            <span>{{ video.title }}</span>
            <span class="shelf__muted">{{ video.length }}</span>
          </a>
        </Slide>

        <template #addons>
          <div class="shelf__footer">
            <a href="#videos">View all videos</a>
            <Navigation />
          </div>
        </template>
      </Carousel>
    </section>
  </div>
</template>

<style>
.shelves {
  --vc-nav-background: #38383d;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 36px;
  --vc-nav-width: 36px;
  background: #111;
  color: #fff;
  font-family: system-ui, sans-serif;
  /* Cuts the cards at the edge of the page. With hidden, keyboard focus could scroll it */
  overflow: clip;
  padding-block: 32px;
}

.shelf {
  margin-inline: auto;
  max-width: 1250px;
  width: calc(100% - 48px);
}

.shelf + .shelf {
  margin-top: 48px;
}

.shelf h2 {
  font-size: 26px;
  line-height: 1.2;
  margin: 0 0 20px;
}

.shelf .carousel__viewport {
  overflow: visible;
}

.shelf .carousel__slide {
  align-items: stretch;
}

.shelf__card {
  border-radius: 16px;
  color: inherit;
  display: flex;
  flex-direction: column;
  gap: 6px;
  line-height: 1.4;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.shelf__card img {
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  display: block;
  height: auto;
  margin-bottom: 8px;
  object-fit: cover;
  width: 100%;
}

.shelf__event {
  background: #212124;
  min-height: 190px;
  padding: 20px;
}

.shelf__event strong {
  font-size: 18px;
}

.shelf__muted {
  color: #a8a8ad;
  font-size: 14px;
}

.shelf__date {
  align-items: center;
  display: flex;
  font-size: 14px;
  gap: 10px;
  margin-top: auto;
}

.shelf__badge {
  background: #3d3d42;
  border-radius: 6px;
  font-weight: 600;
  padding: 3px 8px;
}

.shelf__footer {
  align-items: center;
  display: flex;
  gap: 12px;
  margin-top: 24px;
}

.shelf__footer a {
  background: #38383d;
  border-radius: 999px;
  color: #fff;
  font-size: 14px;
  margin-inline-end: auto;
  padding: 8px 16px;
  text-decoration: none;
}

.shelf .carousel__prev,
.shelf .carousel__next {
  position: static;
  transform: none;
}

.shelf a:focus-visible,
.shelf button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .shelf .carousel__track {
    transition: none;
  }
}
</style>
```
