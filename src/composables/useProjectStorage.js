import { ref } from 'vue'
const STORAGE_KEY = 'project-tracker:projects'

export function useProjectStorage() {
  const initialized = ref(false)

  function load() {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    try { return JSON.parse(raw) } catch (e) { console.error('parse error', e); return [] }
  }

  function save(projects) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(projects)) } catch (e) { console.error('save error', e) }
  }

  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2,7)
  }

  return { load, save, generateId }
}
