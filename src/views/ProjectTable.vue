<!-- src/components/ProjectTable.vue -->
<template>
  <table class="w-full border-collapse border border-gray-200">
    <thead class="bg-sky-600 text-red">
      <tr>
        <th class="border p-2">Név-545456465</th>
        <th class="border p-2">Költségvetés</th>
        <th class="border p-2">Kezdés</th>
        <th class="border p-2">Műveletek</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="project in projects" :key="project.id">
        <td class="border p-2">{{ project.name }}</td>
        <td class="border p-2">{{ project.budget }}</td>
        <td class="border p-2">{{ new Date(project.startDate).toLocaleDateString("hu-HU") }}</td>
        <td class="border p-2 text-center">
          <button @click="$emit('edit', project.id)" class="text-blue-500 hover:underline">Szerkesztés</button>
          <button @click="$emit('delete', project.id)" class="text-red-500 hover:underline ml-2">Törlés</button>
        </td>
      </tr>

      <tr v-if="projects.length === 0">
        <td colspan="4" class="text-center text-gray-400 py-4">Nincsenek projektek</td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  projects: {
    type: Array,
    default: () => [],
  },
});
</script>
