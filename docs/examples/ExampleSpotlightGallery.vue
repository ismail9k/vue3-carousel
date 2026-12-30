<script setup>
import '../../dist/carousel.css'
import { Autoplay, Carousel, Pagination, Slide } from '../../dist/carousel.mjs'

// Shared by the timer and the filling dot
const delay = 6000

const settings = {
  // The rest of the width shows the cards on both sides
  itemsToShow: 1.15,
  gap: 12,
  breakpointMode: 'carousel',
  breakpoints: {
    600: { itemsToShow: 1.3, gap: 16 },
    1200: { itemsToShow: 1.8, gap: 20 },
  },
  wrapAround: true,
  transition: 700,
  transitionEasing: 'cubic-bezier(0.4, 0, 0.2, 1)',
  i18n: { ariaGallery: 'Featured stories' },
}

const stories = [
  {
    id: 1015,
    title: 'Down the fjord',
    text: 'Three quiet days by kayak.',
    url: '#fjord',
    action: 'Read more',
  },
  {
    id: 1036,
    title: 'Winter camp',
    text: 'How to stay warm above the snow line.',
    url: '#winter',
    action: 'Watch now',
  },
  {
    id: 1039,
    title: 'Hidden waterfalls',
    text: 'A forest walk for a slow weekend.',
    url: '#waterfalls',
    action: 'See the route',
  },
  {
    id: 1016,
    title: 'Red rock country',
    text: 'The best hour to see the canyon.',
    url: '#canyon',
    action: 'Read more',
  },
  {
    id: 1018,
    title: 'Above the clouds',
    text: 'Five hill paths for beginners.',
    url: '#hills',
    action: 'Pick a path',
  },
].map((story) => ({
  ...story,
  image: `https://picsum.photos/id/${story.id}/1200/675`,
}))
</script>

<template>
  <div class="spotlight" :style="{ '--delay': `${delay}ms` }">
    <Carousel v-bind="settings">
      <Slide v-for="story in stories" :key="story.id">
        <article class="spotlight__card">
          <!-- Empty alt: the image is decoration behind the text -->
          <img :src="story.image" alt="" width="1200" height="675" />
          <div class="spotlight__caption">
            <a :href="story.url" :aria-label="`${story.action}: ${story.title}`">
              {{ story.action }}
            </a>
            <p>
              <strong>{{ story.title }}</strong>
              {{ story.text }}
            </p>
          </div>
        </article>
      </Slide>

      <template #addons>
        <div class="spotlight__controls">
          <Pagination />
          <Autoplay :delay="delay" />
        </div>
      </template>
    </Carousel>
  </div>
</template>

<style>
.spotlight {
  --vc-autoplay-background: #2a2a2e;
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 48px;
  background: #111;
  color: #fff;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  padding-block: 16px;
}

.spotlight__card {
  aspect-ratio: 4 / 5;
  border-radius: 24px;
  overflow: hidden;
  position: relative;
  width: 100%;
}

.spotlight__card img {
  display: block;
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.spotlight__caption {
  align-items: start;
  /* Dark enough behind the text for any photo */
  background: linear-gradient(transparent, rgb(0 0 0 / 75%) 72px);
  display: flex;
  flex-direction: column-reverse;
  gap: 16px;
  inset: auto 0 0;
  padding: 88px 24px 24px;
  position: absolute;
  text-align: start;
}

.spotlight__caption p {
  font-size: 17px;
  line-height: 1.4;
  margin: 0;
}

.spotlight__caption strong {
  display: block;
}

.spotlight__caption a {
  background: #fff;
  border-radius: 999px;
  color: #111;
  flex-shrink: 0;
  font-size: 15px;
  padding: 10px 18px;
  text-decoration: none;
}

/* The cards on the sides step back until they are current */
.spotlight__caption > * {
  transition: opacity 400ms;
}

.spotlight .carousel__slide:not(.carousel__slide--active) .spotlight__caption > * {
  opacity: 0.45;
}

@container (min-width: 480px) {
  .spotlight__card {
    aspect-ratio: 16 / 9;
  }

  .spotlight__caption {
    align-items: center;
    flex-direction: row;
  }
}

.spotlight__controls {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 20px;
}

.spotlight .carousel__pagination,
.spotlight .carousel__autoplay {
  position: static;
  transform: none;
}

.spotlight .carousel__autoplay {
  --vc-icn-width: 60%;
  border-radius: 50%;
}

.spotlight .carousel__pagination {
  align-items: center;
  background: #2a2a2e;
  border-radius: 999px;
  gap: 0;
  padding-inline: 12px;
}

/* The button is larger than its dot, so it is easy to press */
.spotlight .carousel__pagination-button {
  background: none;
  height: 32px;
  padding-inline: 8px;
  transition: width 400ms;
  width: 24px;
}

.spotlight .carousel__pagination-button--active {
  width: 60px;
}

.spotlight .carousel__pagination-button::before {
  background: #97979d;
  border-radius: 4px;
  content: '';
  display: block;
  height: 8px;
}

.spotlight .carousel__pagination-button--active::before {
  background: linear-gradient(#fff, #fff) no-repeat #66666c;
}

/* Fills only while the timer runs. A hold restarts the timer, and so the fill */
.spotlight__controls:has(.carousel__autoplay--playing:not(.carousel__autoplay--holding))
  .carousel__pagination-button--active::before {
  animation: spotlight-fill var(--delay) linear;
}

@keyframes spotlight-fill {
  from {
    background-size: 0 100%;
  }

  to {
    background-size: 100% 100%;
  }
}

.spotlight a:focus-visible,
.spotlight button:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .spotlight .carousel__track,
  .spotlight .carousel__pagination-button,
  .spotlight__caption > * {
    transition: none;
  }
}
</style>
