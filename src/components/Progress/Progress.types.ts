import { Carousel, CarouselExposed } from '@/components/Carousel'

export type ProgressProps = {
  carousel?: InstanceType<typeof Carousel> & CarouselExposed
}
