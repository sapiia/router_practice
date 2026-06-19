<script setup lang="ts">
</script>

<template>
  <header>
   
    <div class="wrapper">
      <h1>Router Practice App</h1>
      <nav>
        <RouterLink to="/">Home</RouterLink>
        <RouterLink to="/about">About</RouterLink>
        <RouterLink to="/projects">Projects</RouterLink>
        <RouterLink to="/invalid-path">Not Found</RouterLink>
      </nav>
    </div>
  </header>

  <main>
    <RouterView class="RouterView" />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}
.RouterView{
  align-items: center;
}
.logo {
  display: block;
  margin: 0 auto 2rem;
}
.wrapper{
  align-items: center;
}
nav {
  display: flex;
  gap: 1rem;
}

a {
  text-decoration: none;
  color: #42b983;
}

a.router-link-exact-active {
  text-decoration: underline;
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }
}
</style>
