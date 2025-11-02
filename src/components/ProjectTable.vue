<template>
  <div class="overflow-x-scroll">
    <table class="min-w-full bg-white shadow rounded">
      <thead class="bg-sky-50">
        <tr>
          <th class="p-2 md:px-4 md:py-2 text-left">Név</th>
          <th class="p-2 md:px-4 md:py-2 text-left">Leírás</th>
          <th class="p-2 md:px-4 md:py-2 text-left">Kezdés</th>
          <th class="p-2 md:px-4 md:py-2 text-left">Költség</th>
          <th class="p-2 md:px-4 md:py-2">Műveletek</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="p in projects" :key="p.id" class="border-t">
          <td class="font-semibold p-2 md:px-4 md:py-2">{{ p.name }}</td>
          <td v-if="p.description.length < maxmobilelength" class="md:hidden p-2 md:px-4 md:py-2">{{ p.description }}</td>
          <td v-if="p.description.length >= maxmobilelength" class="md:hidden p-2 md:px-4 md:py-2">{{ p.description.substring(0, maxmobilelength) + "..." }}</td>
          <td v-if="p.description.length < maxlength" class="hidden md:block p-2 md:px-4 md:py-2">{{ p.description }}</td>
          <td v-if="p.description.length >= maxlength" class="hidden md:block p-2 md:px-4 md:py-2">{{ p.description.substring(0, maxlength) + "..." }}</td>
          <td class="p-2 md:px-4 md:py-2">{{ formatDate(p.startDate) }}</td>
          <td class="p-2 md:px-4 md:py-2">{{ formatCurrency(p.budget) }}</td>
          <td class="p-2 md:px-4 md:py-2">
            <div class="flex gap-4 justify-end">
              <button @click="$emit('edit', p.id)" class="flex items-center space-x-2 text-sky-600 hover:text-sky-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                </svg>
                <span>Szerkesztés</span>
              </button>
              <button @click="$emit('delete', p.id)" class="flex items-center space-x-2 text-red-600 hover:text-red-800">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                  <path stroke-linecap="round" stroke-linejoin="round" d="m20.25 7.5-.625 10.632a2.25 2.25 0 0 1-2.247 2.118H6.622a2.25 2.25 0 0 1-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125Z" />
                </svg>
                <span>Törlés</span>
              </button>
            </div>
          </td>
        </tr>
        <tr v-if="projects.length === 0">
          <td colspan="5" class="p-4 text-center text-gray-500">Nincsenek projektek</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { defineProps } from "vue";
import { formatDate, formatCurrency } from "../utils/formatters";
const props = defineProps({ projects: { type: Array, default: () => [] } });
const maxmobilelength = 15;
const maxlength = 100;
</script>
