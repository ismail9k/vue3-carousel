# Examples

This page showcases examples of the carousel component with live demos. Explore different configurations from basic to advanced, and use the provided code samples as starting points for your own implementations.

## Examples with prompts

Each of these has its own page with the parts it uses, the full code and a prompt you can paste into a coding agent.

- [Product cards](/examples/product-cards): a row of cards that shows more on wider screens
- [Hero banner](/examples/hero-banner): large messages that fade on a timer, with a pause button
- [Spotlight gallery](/examples/spotlight-gallery): a large centered card with its neighbors in view and a dot that fills
- [Card shelves](/examples/card-shelves): rows of cards that run off the page, with buttons below
- [Gallery with thumbnails](/examples/gallery-thumbnails): one large photo with small pictures to jump between
- [Polaroid arc](/examples/polaroid-arc): instant photos on a wheel that turns as you drag
- [3D carousel](/examples/3d-carousel): a ring of photos that spins when dragged
- [Polaroids on a string](/examples/polaroid-string): photos that hang from a curve and swing as you drag
- [Viewfinder flip](/examples/viewfinder-flip): folded photos that turn flat inside a frame
- [Card deck](/examples/card-deck): a pile of photos where the top card goes back under the others

## Basic

A simple implementation of the carousel with default settings.

<live-codes :code="examples.BasicExample" />

## Wrap Around

Demonstrates a carousel with continuous wrap-around functionality.

<live-codes :code="examples.WrapAroundExample" />

## Vertical

Showcases a vertically scrolling carousel. Adjust the height to better fit your content.

<live-codes :code="examples.VerticalExample" height="475px" />

## Breakpoints

An example of a responsive carousel with breakpoints for varying screen sizes.

<live-codes :code="examples.BreakpointsExample" />

## Autoplay

Illustrates the carousel with autoplay functionality enabled.

<live-codes :code="examples.AutoplayExample" />

## Marquee

Scrolls the slides continuously at a constant speed, pausing on hover.

<live-codes :code="examples.MarqueeExample" />

## Mouse Wheel

Demonstrates the carousel with mouse wheel scrolling navigation enabled.

<live-codes :code="examples.MouseWheelExample" />

## Native CSS

A scroll-snap carousel driven by the browser. Its buttons and markers are drawn with CSS where the browser supports that, and by the regular navigation and pagination elsewhere.

<live-codes :code="examples.NativeCssExample" />

## Active Classes

An example highlighting active items with custom classes.

<live-codes :code="examples.ActiveClassesExample" />

## Custom Navigation

A demonstration of the carousel with fully customizable navigation controls.

<live-codes :code="examples.CustomNavigationExample" height="260px" />

## Gallery

Transforms the carousel into a gallery-style component.

<live-codes :code="examples.GalleryExample" height="455px" />

<script setup>
import LiveCodes from './.vitepress/components/LiveCodes.vue';
import * as examples from './examples';
</script>
