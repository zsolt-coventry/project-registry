import { createRouter, createWebHistory } from 'vue-router'
import ProjectListView from '../views/ProjectListView.vue'
import ProjectNewView from '../views/ProjectNewView.vue'
import ProjectEditView from '../views/ProjectEditView.vue'

const routes = [
  { path: '/', redirect: '/projects' },
  { path: '/projects', component: ProjectListView },
  { path: '/projects/new', component: ProjectNewView },
  { path: '/projects/:id/edit', component: ProjectEditView, props: true }
]

const router = createRouter({ history: createWebHistory(), routes })

export default router
