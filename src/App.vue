<template>
  <div class="min-h-screen flex flex-col">
    <Navbar />
    <main class="w-full max-w-4xl mx-auto flex-1 p-4">
      <router-view />
    </main>
    <Toast />
  </div>
</template>

<script setup>
import Navbar from "./components/Navbar.vue";
import Toast from "./components/Toast.vue";
</script>
