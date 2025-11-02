<template>
  <h2 class="text-2xl font-semibold mb-4">
    {{ isEdit ? "Projekt szerkesztése" : "Új projekt hozzáadása" }}
  </h2>

  <form @submit.prevent="saveProject" class="space-y-4">
    <!-- Név -->
    <AppTextInput label="Projekt neve" v-model="project.name" required />

    <!-- Leírás -->
    <div>
      <label class="block font-medium mb-1">Leírás</label>
      <textarea v-model="project.description" class="border rounded p-2 w-full" rows="4"></textarea>
    </div>

    <!-- Dátum -->
    <AppTextInput label="Kezdési dátum" v-model="project.startDate" type="date" />

    <!-- Költségvetés -->
    <AppTextInput label="Költségvetés" v-model.number="project.budget" type="number" min="0" required />

    <button type="submit" class="bg-sky-800 hover:bg-sky-900 text-white px-4 py-2 rounded">
      {{ isEdit ? "Mentés" : "Hozzáadás" }}
    </button>
  </form>
</template>

<script setup>
import { reactive, onMounted, computed } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useProjectsStore } from "../store/useProjectsStore";
import AppTextInput from "../components/AppTextInput.vue";

const route = useRoute();
const router = useRouter();
const store = useProjectsStore();

const project = reactive({
  id: null,
  name: "",
  description: "",
  startDate: "",
  budget: 0,
});

const isEdit = computed(() => !!route.params.id);

onMounted(() => {
  if (isEdit.value) {
    const existing = store.projects.find((p) => p.id === route.params.id);
    if (existing) {
      Object.assign(project, existing);
      console.log("✏️ Szerkesztéshez betöltött projekt:", existing);
    } else {
      console.warn("⚠️ Projekt nem található ID alapján:", route.params.id);
    }
  }
});

const saveProject = () => {
  if (!project.name || project.budget <= 0) {
    alert("A név és a költségvetés megadása kötelező!");
    return;
  }

  if (isEdit.value) {
    store.updateProject(project);
  } else {
    store.addProject(project);
  }

  router.push("/projects");
};
</script>
