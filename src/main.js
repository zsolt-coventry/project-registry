// src/main.js
import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./index.css";

// store import (top-level import is ok)
import { useProjectsStore } from "./store/useProjectsStore";

const app = createApp(App);
const pinia = createPinia();
app.use(pinia);
app.use(router);

// most, hogy Pinia telepítve van, kérjük a store-t és töltsük be explicit
const store = useProjectsStore();
store.loadFromLocalStorage(); // debug logot ad és beállítja projects értékét

app.mount("#app");
