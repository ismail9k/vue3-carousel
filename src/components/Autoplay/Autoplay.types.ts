import { Carousel, CarouselExposed } from '@/components/Carousel'

export type AutoplayProps = {
  carousel?: InstanceType<typeof Carousel> & CarouselExposed
  delay?: number
}
