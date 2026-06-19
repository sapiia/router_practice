<script setup lang="ts">
import { useRouter } from 'vue-router'

const router = useRouter()

const projects = [
  { id: 1, name: 'Vue Router Practice' },
  { id: 2, name: 'Counter App' },
  { id: 3, name: 'Todo List' },
]

function navigate(projectId: number) {
  router.push({ name: 'project-detail', params: { id: String(projectId) } })
}
</script>

<template>
  <section class="projects">
    <h1>Projects</h1>
    <ul>
      <li v-for="project in projects" :key="project.id">
        <button type="button" @click="navigate(project.id)">
          {{ project.name }}
        </button>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.projects {
  padding: 1rem;
}
button {
  margin: 0.25rem 0;
}
</style>
