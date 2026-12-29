# Hero Banner

A large banner at the top of a page that fades between a few messages, with a pause button and a position bar.

## When to use it

Use it for two to five messages that each deserve the full width. When people need to compare items side by side, product cards fit better.

## Demo

Three banners with a heading, text and a link. They change every six seconds, wait while the pointer or keyboard focus is on them, and can be paused.

## Parts and settings used

- [`Autoplay`](https://vue3-carousel.ismail9k.com/components/autoplay.md): advances the banners and gives people a button to pause them
- [`Progress`](https://vue3-carousel.ismail9k.com/components/progress.md): shows which banner is current, not the time left
- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons
- [`slideEffect: 'fade'`](https://vue3-carousel.ismail9k.com/config.md): changes the banner in place, which suits a full-width image
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): continues from the last banner to the first; without it `Autoplay` pauses at the last one
- [`height`](https://vue3-carousel.ismail9k.com/config.md): keeps the page still while images load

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

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Autoplay, Carousel, Navigation, Progress, Slide } from 'vue3-carousel'

const settings = {
  height: 420,
  slideEffect: 'fade',
  wrapAround: true,
  transition: 600,
  i18n: { ariaGallery: 'Featured trips' },
}

const banners = [
  {
    id: 1036,
    title: 'Winter in the mountains',
    text: 'Guided snow hikes with a warm tent at the end of the day.',
    url: '#winter',
    action: 'See winter trips',
  },
  {
    id: 1039,
    title: 'Follow the waterfalls',
    text: 'Four days on green forest trails, with small groups.',
    url: '#waterfalls',
    action: 'See the route',
  },
  {
    id: 1016,
    title: 'Sunset in the canyon',
    text: 'Red rock, open sky and a camp far from the city.',
    url: '#canyon',
    action: 'Plan your visit',
  },
].map((banner) => ({
  ...banner,
  image: `https://picsum.photos/id/${banner.id}/1600/840`,
}))
</script>

<template>
  <Carousel v-bind="settings" class="hero">
    <Slide v-for="banner in banners" :key="banner.id">
      <div class="hero__banner">
        <!-- Empty alt: the image is decoration behind the text -->
        <img :src="banner.image" alt="" class="hero__image" />
        <div class="hero__content">
          <h2>{{ banner.title }}</h2>
          <p>{{ banner.text }}</p>
          <a :href="banner.url">{{ banner.action }}</a>
        </div>
      </div>
    </Slide>

    <template #addons>
      <Navigation />
      <Autoplay :delay="6000" />
      <Progress />
    </template>
  </Carousel>
</template>

<style>
.hero {
  --vc-autoplay-background: rgb(0 0 0 / 60%);
  --vc-autoplay-color: #fff;
  --vc-autoplay-size: 40px;
  --vc-nav-background: rgb(0 0 0 / 60%);
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #fff;
  --vc-nav-color-hover: #fff;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  --vc-progress-background: rgb(255 255 255 / 40%);
  --vc-progress-color: #fff;
  color: #fff;
  font-family: system-ui, sans-serif;
}

.hero .carousel__prev,
.hero .carousel__next {
  margin-inline: 12px;
}

.hero .carousel__autoplay {
  border-radius: 50%;
  inset-block-end: 16px;
  inset-inline-start: 12px;
}

.hero button:focus-visible,
.hero a:focus-visible {
  outline: 3px solid #fff;
  outline-offset: 2px;
}

.hero__banner {
  height: 100%;
  position: relative;
  width: 100%;
}

.hero__image {
  height: 100%;
  object-fit: cover;
  width: 100%;
}

.hero__content {
  /* Dark enough for white text on any photo */
  background: rgb(0 0 0 / 60%);
  display: flex;
  flex-direction: column;
  inset: 0;
  justify-content: center;
  /* Clear of the buttons on both sides */
  padding: 24px 72px;
  position: absolute;
  text-align: start;
}

.hero__content h2 {
  font-size: clamp(24px, 5vw, 44px);
  line-height: 1.15;
  margin: 0;
}

.hero__content p {
  font-size: 18px;
  line-height: 1.5;
  margin: 12px 0 20px;
  max-width: 40ch;
}

.hero__content a {
  align-self: start;
  background: #fff;
  border-radius: 8px;
  color: #111827;
  font-weight: 600;
  padding: 12px 20px;
  text-decoration: none;
}
</style>
```
