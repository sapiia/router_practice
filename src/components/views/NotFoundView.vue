<script setup lang="ts">
import { useRoute, RouterLink } from 'vue-router'

const route = useRoute()
</script>

<template>
  <section class="not-found">
    <h1>404</h1>
    <p>
      Path
      <code>{{ route.path }}</code>
      could not be found.
    </p>
    <RouterLink to="/">Go to Home</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  padding: 1rem;
}
</style>
