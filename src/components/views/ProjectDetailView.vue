<script setup lang="ts">
import { useRoute } from 'vue-router'

const route = useRoute()
const projectId = route.params.id as string | undefined

const projects: Record<string, string> = {
  '1': 'Vue Router Practice',
  '2': 'Counter App',
  '3': 'Todo List',
}

const projectName = projectId ? projects[projectId] ?? 'Unknown project' : 'Unknown project'
</script>

<template>
  <section class="project-detail">
    <h1>Project Detail</h1>
    <p>
      Project id:
      <strong>{{ projectId }}</strong>
    </p>
    <p>
      Project name:
      <strong>{{ projectName }}</strong>
    </p>
  </section>
</template>

<style scoped>
.project-detail {
  padding: 1rem;
}
</style>
