<script lang="ts">
  let { children } = $props();
</script>

<nav>
  <a href="/">Inicio</a>
  <a href="/create">Nuevo Item</a>
</nav>

<main>
  {@render children()}
</main>

<style>
  nav {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    background: #f5f5f5;
    border-bottom: 1px solid #ddd;
  }
  nav a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
  }
  nav a:hover {
    color: #007bff;
  }
  main {
    padding: 1rem;
    max-width: 800px;
    margin: 0 auto;
  }
</style>
