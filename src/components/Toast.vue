<template>
  <div v-if="toast.state.visible" :class="['fixed right-4 bottom-4 p-3 rounded shadow', toast.state.type==='success'? 'bg-green-600':'bg-gray-800']" class="text-white">
    {{ toast.state.text }}
  </div>
</template>

<script setup>
import { useToast } from '../composables/useToast'
const toast = useToast()
</script>
