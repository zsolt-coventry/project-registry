<template>
  <ProjectForm @save="onSave" @cancel="onCancel" />
</template>

<script setup>
import ProjectForm from "./ProjectForm.vue";
import { useProjectsStore } from "../store/useProjectsStore";
import { useRouter } from "vue-router";

const store = useProjectsStore();
const router = useRouter();

function onSave(payload) {
  store.addProject(payload);
  router.push("/projects");
}
function onCancel() {
  router.push("/projects");
}
</script>
