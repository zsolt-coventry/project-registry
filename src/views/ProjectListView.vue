<template>
  <div class="mb-4 flex justify-between items-center">
    <h2 class="text-2xl font-semibold">Projektek Listája</h2>
    <p class="text-gray-600">Összes: {{ store.count }}</p>
  </div>

  <div class="mb-4 flex gap-2">
    <input v-model="search" placeholder="Keresés..." class="border p-2 rounded flex-1" />

    <button @click="clear" class="flex items-center space-x-2 text-red-600 hover:text-red-800">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6"><path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z"></path></svg><span>Törlés</span>
    </button>
  </div>

  <ProjectTable :projects="filteredProjects" @delete="deleteProject" @edit="editProject" />
</template>

<script setup>
import { computed, ref } from "vue";
import { useRouter } from "vue-router";
import { useProjectsStore } from "../store/useProjectsStore";
import ProjectTable from "../components/ProjectTable.vue";

const store = useProjectsStore();
const router = useRouter();

const search = ref("");

// Szűrés a projektekre
const filteredProjects = computed(() => {
  if (!search.value) return store.projects;
  return store.projects.filter((p) => p.name.toLowerCase().includes(search.value.toLowerCase()));
});

// Keresés törlése
const clear = () => {
  search.value = "";
};

// Törlés gomb
const deleteProject = (id) => {
  if (confirm("Biztosan törölni szeretnéd ezt a projektet?")) {
    store.deleteProject(id);
  }
};

// Szerkesztés gomb
const editProject = (id) => {
  router.push(`/projects/${id}/edit`);
};
</script>
