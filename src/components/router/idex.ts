import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/components/views/HomeView.vue'
import AboutView from '@/components/views/AboutView.vue'
import ProjectsView from '@/components/views/ProjectsView.vue'
import ProjectDetailView from '@/components/views/ProjectDetailView.vue'
import NotFoundView from '@/components/views/NotFoundView.vue'

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/about', name: 'about', component: AboutView },
  { path: '/projects', name: 'projects', component: ProjectsView },
  // Dynamic Routing
  { path: '/projects/:id', name: 'project-detail', component: ProjectDetailView },
  // 404 Page Catch-all
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
