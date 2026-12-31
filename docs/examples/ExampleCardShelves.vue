<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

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
