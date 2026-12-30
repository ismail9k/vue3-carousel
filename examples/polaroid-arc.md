# Polaroid Arc

Instant photos fanned around a large wheel. The wheel turns as you drag, the title rolls along the same curve and the background takes the color of the current photo.

## When to use it

Use it for a small set of photos or stories where the mood matters more than speed, such as a portfolio or a campaign page. When people need to find one photo quickly, a gallery with thumbnails fits better.

## Demo

Eight photos with a title and a caption. Drag the wheel or use the buttons; it continues from the last photo to the first.

## Parts and settings used

- [`Navigation`](https://vue3-carousel.ismail9k.com/components/navigation.md): the previous and next buttons, for people who do not drag
- [`Counter`](https://vue3-carousel.ismail9k.com/components/counter.md): shows which photo is current, between the buttons
- [`itemsToShow`](https://vue3-carousel.ismail9k.com/config.md): sets how far to drag for one photo, a third of the width here
- [`breakpoints` and `breakpointMode`](https://vue3-carousel.ismail9k.com/config.md): a fifth of the width once the carousel is 900px wide, so the wheel keeps pace with the pointer
- [`wrapAround`](https://vue3-carousel.ismail9k.com/config.md): makes the wheel endless
- [`transition` and `transitionEasing`](https://vue3-carousel.ismail9k.com/config.md): a slow turn that settles gently; the CSS reuses both, so the wheel and the carousel stay in step
- [`drag` event](https://vue3-carousel.ismail9k.com/api/events.md#drag): turns the wheel with the pointer before the slide changes
- [`currentSlide`](https://vue3-carousel.ismail9k.com/api/data.md): the angle of each photo is its distance from this index

The design is inspired by [Polaroid Arc](https://21st.dev/@reacthive/components/polaroid-arc) by ReactHive.

## Prompt

```text
Build a wheel of instant photos in this Vue 3 project with vue3-carousel 0.20.0 or newer.
Reference: https://vue3-carousel.ismail9k.com/examples/polaroid-arc.md
Use: Carousel and Slide with one print per slide; itemsToShow 3, or 5 from 900px with breakpointMode "carousel", and wrapAround; Navigation and Counter in the addons slot, centered below the prints; the wheel in CSS only, where an element inside each slide cancels the slide's straight move with translateX and rotates around a point below the carousel, by its index minus the carousel's currentSlide; the drag event divided by slideSize as an extra offset while the carousel has the is-dragging class; the --vc-transition-duration and --vc-transition-easing variables on everything that turns.
Adapt: take the photos, titles, captions, fonts and background tones from this project. Use at least seven photos, and keep titles to about nine characters or make the title font smaller. Change the angle, the hub distance and the print width together so that prints do not overlap.
Keep: currentSlide as a CSS variable on the wrapper, not in the slide's content, because the copies that make the loop do not get slot updates; titles and captions are real text with at least 4.5:1 contrast on every tone; every photo has alt text; ariaGallery in i18n says what the photos are about; no turning when reduced motion is on.
Do not: write your own drag, snapping, loop or slide index logic, and do not set slideEffect "fade", because the wheel needs the moving track.
Check: the wheel follows the pointer while dragging and settles on a photo; going from the last photo to the first and back shows no jump or gap; the title and background change with the photo; at 375px wide the current print and its whole title are visible; the buttons work with the keyboard and show focus; the console has no errors or warnings.
```

## Code

```vue
<script setup>
import 'vue3-carousel/carousel.css'
import { Carousel, Counter, Navigation, Slide } from 'vue3-carousel'
import { ref } from 'vue'

const carousel = ref()
const current = ref(0)
const dragged = ref(0)

const settings = {
  // Dragging by the width of one slide turns the wheel by one print
  itemsToShow: 3,
  breakpointMode: 'carousel',
  breakpoints: { 900: { itemsToShow: 5 } },
  wrapAround: true,
  height: 560,
  transition: 900,
  transitionEasing: 'cubic-bezier(0.22, 1, 0.36, 1)',
  i18n: {
    ariaGallery: 'Travel photos',
    ariaNextSlide: 'Next photo',
    ariaPreviousSlide: 'Previous photo',
  },
}

// Titles stay short enough to fit the arc, and every tone is light enough for dark text
const photos = [
  {
    id: 1016,
    title: 'Red Rock',
    caption: 'Canyon at sunset',
    alt: 'A red rock canyon at sunset',
    tone: '#e59a6b',
  },
  {
    id: 1015,
    title: 'Fjord',
    caption: 'Still blue water',
    alt: 'A blue fjord between steep rock walls',
    tone: '#9cc3d9',
  },
  {
    id: 1018,
    title: 'Low Cloud',
    caption: 'Path in the hills',
    alt: 'A path winding through green hills under low clouds',
    tone: '#b5c48f',
  },
  {
    id: 1036,
    title: 'Snowfall',
    caption: 'Camp below the peaks',
    alt: 'A snowy camp in front of mountain peaks',
    tone: '#c3cfe2',
  },
  {
    id: 1039,
    title: 'Falls',
    caption: 'Green forest valley',
    alt: 'A waterfall dropping into a green forest valley',
    tone: '#8fc09c',
  },
  {
    id: 58,
    title: 'Beacon',
    caption: 'Lighthouse on the rocks',
    alt: 'A lighthouse on a rocky shore, in black and white',
    tone: '#c9c7c2',
  },
  {
    id: 49,
    title: 'Windmill',
    caption: 'White houses by the sea',
    alt: 'White houses and a windmill on a hillside above the sea',
    tone: '#ecd08f',
  },
  {
    id: 76,
    title: 'Old Shed',
    caption: 'Resting bicycle',
    alt: 'A green bicycle leaning on a weathered wooden shed',
    tone: '#d3ab8c',
  },
].map((photo) => ({
  ...photo,
  image: `https://picsum.photos/id/${photo.id}/480/560`,
}))

// Part of a slide the pointer has moved, so the wheel follows the finger
const onDrag = ({ deltaX }) => {
  dragged.value = deltaX / carousel.value.slideSize
}
</script>

<template>
  <!-- On the wrapper, because the copies that make the loop do not get slot updates -->
  <div
    class="arc"
    :style="{
      '--current': carousel?.currentSlide ?? 0,
      '--dragged': dragged,
      background: photos[current].tone,
    }"
  >
    <!-- The curve that every title is written along -->
    <svg width="0" height="0" class="arc__curve" aria-hidden="true">
      <path id="polaroid-arc-curve" d="M0 85A501 501 0 0 1 340 85" />
    </svg>

    <Carousel ref="carousel" v-bind="settings" v-model="current" @drag="onDrag">
      <Slide v-for="photo in photos" :key="photo.id" v-slot="{ currentIndex }">
        <div class="arc__arm" :style="{ '--index': currentIndex }">
          <figure class="arc__print">
            <img :src="photo.image" :alt="photo.alt" width="480" height="560" />
            <figcaption>
              <svg viewBox="0 0 340 90" class="arc__title">
                <text text-anchor="middle">
                  <textPath href="#polaroid-arc-curve" startOffset="50%">
                    {{ photo.title }}
                  </textPath>
                </text>
              </svg>
              {{ photo.caption }}
            </figcaption>
          </figure>
        </div>
      </Slide>

      <template #addons>
        <Navigation />
        <Counter />
      </template>
    </Carousel>
  </div>
</template>

<style>
.arc {
  --vc-counter-color: #161616;
  --vc-nav-border-radius: 50%;
  --vc-nav-color: #161616;
  --vc-nav-color-hover: #161616;
  --vc-nav-height: 44px;
  --vc-nav-width: 44px;
  color: #161616;
  container-type: inline-size;
  font-family: system-ui, sans-serif;
  transition: background-color 900ms;
}

.arc__curve {
  position: absolute;
}

.arc .carousel.is-dragging {
  --drag: var(--dragged);
}

/*
 * The carousel moves its slides along a straight line. Each arm cancels that move and
 * turns around a hub below the carousel instead, with the same duration and easing.
 */
.arc__arm {
  /* Slides away from the middle: 0 is the current one, 1 the next one */
  --offset: calc(var(--index) - var(--current) + var(--drag, 0));
  --distance: max(var(--offset), -1 * var(--offset));
  --print: clamp(150px, 24cqi, 220px);
  display: grid;
  flex-shrink: 0;
  height: 100%;
  place-content: center;
  transform: translateX(calc(var(--offset) * -100%)) rotate(calc(var(--offset) * 16deg));
  transform-origin: 50% calc(50% + 4.2 * var(--print));
  width: 100%;
}

.arc__print {
  background: #fdfcf9;
  box-shadow: 0 12px 28px rgb(0 0 0 / 25%);
  margin: 0;
  padding: 5% 5% 0;
  position: relative;
  transform: scale(calc(1 - 0.14 * min(1, var(--distance))));
  width: var(--print);
}

.arc__print img {
  aspect-ratio: 6 / 7;
  display: block;
  height: auto;
  object-fit: cover;
  width: 100%;
}

.arc__print figcaption {
  font-size: 13px;
  line-height: 40px;
  text-align: center;
  white-space: nowrap;
}

.arc__title {
  bottom: 100%;
  fill: currentcolor;
  font-size: 40px;
  font-weight: 700;
  left: 50%;
  letter-spacing: -0.03em;
  /* The ends of the curve hang beside the print */
  margin: 0 0 -20% -170%;
  opacity: calc(1 - 1.6 * var(--distance));
  overflow: visible;
  pointer-events: none;
  position: absolute;
  width: 340%;
}

.arc__arm,
.arc__print,
.arc__title {
  transition: var(--vc-transition-easing);
  transition-duration: var(--vc-transition-duration);
  transition-property: transform, opacity;
}

.arc .carousel__prev,
.arc .carousel__next,
.arc .carousel__counter {
  inset: auto auto 24px 50%;
  transform: translateX(-50%);
}

.arc .carousel__prev,
.arc .carousel__next {
  border: 1px solid;
}

.arc .carousel__prev {
  margin-left: -80px;
}

.arc .carousel__next {
  margin-left: 80px;
}

.arc .carousel__counter {
  line-height: 36px;
}

.arc button:focus-visible {
  outline: 3px solid #161616;
  outline-offset: 2px;
}

@media (prefers-reduced-motion: reduce) {
  .arc,
  .arc .carousel__track,
  .arc__arm,
  .arc__print,
  .arc__title {
    transition: none;
  }
}
</style>
```
