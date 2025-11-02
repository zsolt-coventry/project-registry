import { describe, it, expect } from 'vitest'
import { useValidation } from '../src/composables/useValidation'

describe('validation', () => {
  it('rejects empty name', () => {
    const { validateProject } = useValidation()
    const { valid } = validateProject({ name:'', budget:10 })
    expect(valid).toBe(false)
  })
  it('rejects non-positive budget', () => {
    const { validateProject } = useValidation()
    const { valid } = validateProject({ name:'X', budget:0 })
    expect(valid).toBe(false)
  })
})
