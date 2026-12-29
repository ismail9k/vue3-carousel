<script setup>
import '../../dist/carousel.css'
import { Carousel, Navigation, Slide } from '../../dist/carousel.mjs'

const settings = {
  // A part of the next card shows that there is more
  itemsToShow: 1.2,
  gap: 16,
  snapAlign: 'start',
  // Based on the carousel's own width, so it fits any layout
  breakpointMode: 'carousel',
  // Scrolling by whole cards in view makes Next stop as soon as the last one shows
  breakpoints: {
    600: { itemsToShow: 2.5, itemsToScroll: 2 },
    960: { itemsToShow: 4, itemsToScroll: 4 },
  },
  i18n: {
    ariaGallery: 'Popular products',
    ariaNextSlide: 'Next products',
    ariaPreviousSlide: 'Previous products',
  },
}

const products = [
  { id: 21, name: 'White heels', price: '$89' },
  { id: 30, name: 'Vintage mug', price: '$14' },
  { id: 96, name: 'Game controller', price: '$59' },
  { id: 175, name: 'Wall clock', price: '$45' },
  { id: 225, name: 'Glass teapot', price: '$32' },
  { id: 250, name: 'Film camera', price: '$210' },
  { id: 367, name: 'E-reader', price: '$129' },
  { id: 530, name: 'Glass terrarium', price: '$38' },
].map((product) => ({
  ...product,
  url: `#product-${product.id}`,
  image: `https://picsum.photos/id/${product.id}/480/360`,
}))
</script>

<template>
  <Carousel v-bind="settings" class="products">
    <Slide v-for="product in products" :key="product.id">
      <a :href="product.url" class="product">
        <!-- Empty alt: the name is right below -->
        <img :src="product.image" alt="" width="480" height="360" />
        <span class="product__name">{{ product.name }}</span>
        <span class="product__price">{{ product.price }}</span>
      </a>
    </Slide>

    <template #addons>
      <Navigation />
    </template>
  </Carousel>
</template>

<style>
.products {
  --vc-nav-background: #fff;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #1f2937;
  --vc-nav-color-hover: #1f2937;
  --vc-nav-height: 40px;
  --vc-nav-width: 40px;
  font-family: system-ui, sans-serif;
}

.products .carousel__prev,
.products .carousel__next {
  box-shadow: 0 1px 6px rgb(0 0 0 / 35%);
  margin-inline: 8px;
}

.product {
  background: #fff;
  border: 1px solid #d1d5db;
  border-radius: 12px;
  color: #1f2937;
  display: grid;
  gap: 4px;
  overflow: hidden;
  padding-bottom: 12px;
  text-align: start;
  text-decoration: none;
  width: 100%;
}

.product:focus-visible {
  outline: 3px solid #2563eb;
  /* Inside the card, because the carousel hides what is outside it */
  outline-offset: -3px;
}

.product img {
  aspect-ratio: 4 / 3;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.product__name,
.product__price {
  padding-inline: 12px;
}

.product__name {
  font-weight: 600;
}
</style>
