<script setup>
import '../../dist/carousel.css'
import { Autoplay, Carousel, Navigation, Progress, Slide } from '../../dist/carousel.mjs'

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
