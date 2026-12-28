import type { InjectedCarousel } from '@/components/Carousel'

export enum IconName {
  arrowDown = 'arrowDown',
  arrowLeft = 'arrowLeft',
  arrowRight = 'arrowRight',
  arrowUp = 'arrowUp',
  pause = 'pause',
  play = 'play',
}

export type IconNameValue = `${IconName}`

export type IconProps = {
  name: IconNameValue
  title?: string
  carousel?: InjectedCarousel
}
