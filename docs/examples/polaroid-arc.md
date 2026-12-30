# Polaroid Arc

Instant photos fanned around a large wheel. The wheel turns as you drag, the title rolls along the same curve and the background takes the color of the current photo.

## When to use it

Use it for a small set of photos or stories where the mood matters more than speed, such as a portfolio or a campaign page. When people need to find one photo quickly, a gallery with thumbnails fits better.

## Demo

Eight photos with a title and a caption. Drag the wheel or use the buttons; it continues from the last photo to the first.

<live-codes :code="examples.PolaroidArcExample" mode="result" height="580px" />

## Parts and settings used

- [`Navigation`](/components/navigation): the previous and next buttons, for people who do not drag
- [`Counter`](/components/counter): shows which photo is current, between the buttons
- [`itemsToShow`](/config): sets how far to drag for one photo, a third of the width here
- [`breakpoints` and `breakpointMode`](/config): a fifth of the width once the carousel is 900px wide, so the wheel keeps pace with the pointer
- [`wrapAround`](/config): makes the wheel endless
- [`transition` and `transitionEasing`](/config): a slow turn that settles gently; the CSS reuses both, so the wheel and the carousel stay in step
- [`drag` event](/api/events#drag): turns the wheel with the pointer before the slide changes
- [`currentSlide`](/api/data): the angle of each photo is its distance from this index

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

<live-codes :code="examples.PolaroidArcExample" mode="codeblock" height="600px" />

<script setup>
import LiveCodes from '../.vitepress/components/LiveCodes.vue'
import * as examples from './index'
</script>
