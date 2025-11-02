// src/store/useProjectsStore.js
import { defineStore } from "pinia";
import { ref, computed, watch } from "vue";
import { useProjectStorage } from "../composables/useProjectStorage";
import { useToast } from "../composables/useToast";

export const useProjectsStore = defineStore("projects", () => {
  // composable, ami rendelkezik load/save/generateId
  const { load, save, generateId } = useProjectStorage();
  const toast = useToast();

  // azonnal töltsük be az adatokat (rehidratálás)
  const projects = ref(load());

  // figyeljük a változást és mentsük automatikusan (deep)
  watch(
    projects,
    (nv) => {
      try {
        save(nv);
        // debug log
        console.log("💾 LocalStorage mentve, projektek száma:", nv.length);
      } catch (e) {
        console.error("❌ Mentési hiba:", e);
      }
    },
    { deep: true }
  );

  // CRUD
  function addProject(payload) {
    const p = { ...payload, id: generateId() };
    projects.value.push(p);
    toast.success("Projekt hozzáadva");
    console.log("➕ Projekt hozzáadva:", p);
    return p;
  }

  function updateProject(updated) {
    const idx = projects.value.findIndex((p) => p.id === updated.id);
    if (idx !== -1) {
      projects.value.splice(idx, 1, updated);
      toast.success("Projekt frissítve");
      console.log("✏️ Projekt frissítve:", updated);
    } else {
      toast.error("Projekt nem található");
      console.warn("❗ Update: projekt nem található:", updated.id);
    }
  }

  function deleteProject(id) {
    projects.value = projects.value.filter((p) => p.id !== id);
    toast.success("Projekt törölve");
    console.log("🗑️ Projekt törölve, id=", id);
  }

  // explicit betöltő metódus (ha kívülről is akarjuk újratölteni)
  function loadFromLocalStorage() {
    const data = load();
    projects.value = data;
    console.log("✅ Projektek betöltve a LocalStorage-ból (store):", projects.value);
  }

  const count = computed(() => projects.value.length);

  return {
    projects,
    addProject,
    updateProject,
    deleteProject,
    loadFromLocalStorage,
    count,
  };
});
