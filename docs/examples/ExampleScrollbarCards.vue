<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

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
