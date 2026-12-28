import { Carousel, CarouselExposed } from '@/components/Carousel'

export type CounterProps = {
  carousel?: InstanceType<typeof Carousel> & CarouselExposed
}
