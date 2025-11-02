import { reactive } from 'vue'

export function useValidation() {
  const errors = reactive({})

  function validateProject(payload) {
    errors.name = ''
    errors.budget = ''

    if (!payload.name || !payload.name.trim()) errors.name = 'A projekt neve kötelező.'
    if (payload.budget === '' || payload.budget == null || Number(payload.budget) <= 0) errors.budget = 'A költségvetésnek nagyobb kell, hogy legyen, mint 0.'

    return { valid: !errors.name && !errors.budget, errors }
  }

  return { errors, validateProject }
}
