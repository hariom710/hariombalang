import { describe, expect, it } from 'vitest'
import { textVariant, fadeIn, staggerContainer } from '../../src/utils/motion'

describe('existing motion utilities', () => {
  it('textVariant keeps its spring timing and requested delay', () => {
    const variant = textVariant(0.4)
    expect(variant.hidden.y).toBe(-50)
    expect(variant.hidden.opacity).toBe(0)
    expect(variant.show.transition.type).toBe('spring')
    expect(variant.show.transition.duration).toBe(1.25)
    expect(variant.show.transition.delay).toBe(0.4)
  })

  it('fadeIn maps direction to hidden offsets and preserves easing', () => {
    const left = fadeIn('left', 'spring', 0.1, 0.75)
    const up = fadeIn('up', 'tween', 0.2, 1)
    expect(left.hidden.x).toBe(100)
    expect(left.hidden.y).toBe(0)
    expect(up.hidden.x).toBe(0)
    expect(up.hidden.y).toBe(100)
    expect(left.show.transition.ease).toBe('easeOut')
    expect(up.show.transition.duration).toBe(1)
  })

  it('staggerContainer forwards stagger and child delay', () => {
    const variant = staggerContainer(0.3, 0.2)
    expect(variant.show.transition.staggerChildren).toBe(0.3)
    expect(variant.show.transition.delayChildren).toBe(0.2)
  })
})
