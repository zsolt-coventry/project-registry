<template>
  <div>
    <ProjectForm :modelValue="project" @save="onSave" @cancel="onCancel" />
  </div>
</template>

<script setup>
import ProjectForm from "./ProjectForm.vue";
import { useProjectsStore } from "../store/useProjectsStore";
import { useRoute, useRouter } from "vue-router";
import { reactive, onMounted } from "vue";

const store = useProjectsStore();
const route = useRoute();
const router = useRouter();
const project = reactive({ id: "", name: "", description: "", startDate: "", budget: "" });

onMounted(() => {
  const id = route.params.id;
  const found = store.projects.find((p) => p.id === id);
  if (found) Object.assign(project, found);
  else router.push("/projects");
});

function onSave(payload) {
  payload.id = project.id;
  store.updateProject(payload);
  router.push("/projects");
}
function onCancel() {
  router.push("/projects");
}
</script>
