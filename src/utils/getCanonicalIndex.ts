import { mapNumberToRange } from './mapNumberToRange'

/** Maps an index that is mid-loop, so past either end, back to a real slide. */
export function getCanonicalIndex(index: number, slidesCount: number): number {
  return slidesCount > 0 ? mapNumberToRange({ val: index, max: slidesCount - 1 }) : 0
}
