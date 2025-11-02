import { ref, computed } from 'vue'

export function useFilters(itemsRef) {
  const query = ref('')

  const filtered = computed(() => {
    const q = query.value.trim().toLowerCase()
    if (!q) return itemsRef.value
    return itemsRef.value.filter(p => {
      return (p.name||'').toLowerCase().includes(q) || (p.description||'').toLowerCase().includes(q)
    })
  })

  return { query, filtered }
}
