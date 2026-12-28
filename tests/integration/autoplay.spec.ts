import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'

import { Carousel, Slide } from '@/index'

enableAutoUnmount(afterEach)

describe('responsive autoplay', () => {
  let resize: ResizeObserverCallback

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: ResizeObserverCallback) {
          resize = callback
        }

        observe() {}
        unobserve() {}
        disconnect() {}
      }
    )
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    vi.useRealTimers()
  })

  const mountCarousel = () =>
    mount(Carousel, {
      props: {
        autoplay: 0,
        breakpoints: {
          0: { autoplay: 0 },
          600: { autoplay: 100 },
          900: { autoplay: 500 },
        },
        transition: 0,
      },
      slots: {
        default: () =>
          [0, 1, 2, 3, 4].map((index) => h(Slide, { key: index }, () => index)),
      },
    })

  const resizeTo = async (width: number) => {
    vi.stubGlobal('innerWidth', width)
    resize([], {} as ResizeObserver)
    vi.advanceTimersByTime(16)
    await nextTick()
  }

  it('starts and stops the timer as breakpoints enable and disable autoplay', async () => {
    vi.stubGlobal('innerWidth', 500)
    const wrapper = mountCarousel()
    await nextTick()
    expect(wrapper.vm.data.config.autoplay).toBe(0)

    await resizeTo(650)
    expect(wrapper.vm.data.config.autoplay).toBe(100)
    vi.advanceTimersByTime(99)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    vi.advanceTimersByTime(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])

    await resizeTo(500)
    expect(wrapper.vm.data.config.autoplay).toBe(0)
    vi.advanceTimersByTime(1000)
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })

  it('clears an existing timer when entering a breakpoint with autoplay off', async () => {
    vi.stubGlobal('innerWidth', 650)
    const wrapper = mountCarousel()
    await nextTick()
    expect(wrapper.vm.data.config.autoplay).toBe(100)

    await resizeTo(500)
    expect(wrapper.vm.data.config.autoplay).toBe(0)
    vi.advanceTimersByTime(1000)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
  })

  it('uses the new interval instead of the previous breakpoint interval', async () => {
    vi.stubGlobal('innerWidth', 650)
    const wrapper = mountCarousel()
    await nextTick()
    expect(wrapper.vm.data.config.autoplay).toBe(100)

    await resizeTo(1000)
    expect(wrapper.vm.data.config.autoplay).toBe(500)
    vi.advanceTimersByTime(499)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    vi.advanceTimersByTime(1)
    expect(wrapper.emitted('update:modelValue')).toEqual([[1]])
  })
})
