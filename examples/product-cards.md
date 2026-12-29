# Product Cards

A row of product cards that shows more cards on wider screens, with part of the next card in view.

## When to use it

Use it for products, articles or any list of similar cards that people browse at their own pace. For one large promotion at a time, a hero banner fits better.

## Demo

Eight products with an image, name and price. The number of cards follows the width of the carousel: 1.2, 2.5 or 4.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, for people who do not swipe
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md): a fraction leaves part of the next card in view, which shows there is more
- [`breakpoints` and `breakpointMode`](https://vue3-carousel.ismail9k.com/config.md): `'carousel'` counts cards from the carousel's own width, so it also works in a narrow column
- [`itemsToScroll`](https://vue3-carousel.ismail9k.com/config.md): the whole cards in view, so Next shows new cards each time and stops as soon as the last one is visible
- [`snapAlign: 'start'`](https://vue3-carousel.ismail9k.com/config.md) and [`gap`](https://vue3-carousel.ismail9k.com/config.md): line the first card up with the page and space the rest
- [`i18n`](https://vue3-carousel.ismail9k.com/config.md#i18n): names the carousel and its buttons for screen readers

## Prompt

```text
Build a product card carousel in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/product-cards.md
Use: Carousel and Slide with one card per slide; Navigation in the addons slot for previous and next buttons; itemsToShow 1.2 so the next card is partly visible; breakpoints with breakpointMode "carousel" for 2.5 cards from 600px and 4 from 960px, each with itemsToScroll set to the whole cards in view (2 and 4) so every press of Next shows new cards; snapAlign "start" and gap 16 to line the cards up.
Adapt: take the products, links, image sizes, colors and card markup from this project, and reuse its product card component if it has one. Change the breakpoint values if its cards need more room, and keep itemsToScroll in step with itemsToShow.
Keep: each card is one real link with its name and price as text, so people can open it in a new tab and reach it with the keyboard; the focus outline is visible and not cut off; images have a fixed aspect ratio so the page does not jump; ariaGallery in i18n says what the products are.
Do not: write your own scrolling, drag, resize listener or slide index math, and do not add autoplay or a loop. A shopper comparing prices needs the cards to stay still.
Check: at 375px wide one full card and part of the next are visible, and at 1280px four are; the previous button is disabled at the start and the next button as soon as the last card is in view; dragging a card with the mouse does not open its link, and clicking it does; Tab reaches every card and the row moves to show it; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Navigation, Slide } from 'vue3-carousel'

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
```
