import { describe, it, expect } from 'vitest'
import { useProjectStorage } from '../src/composables/useProjectStorage'

describe('useProjectStorage', () => {
  it('generates unique ids', () => {
    const s = useProjectStorage()
    const a = s.generateId()
    const b = s.generateId()
    expect(a).not.toBe(b)
  })
})
