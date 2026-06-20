<script lang="ts">
  import { createItem } from "$lib/itemService";
  import { goto } from "$app/navigation";

  let name = $state("");
  let description = $state("");
  let error = $state("");

  async function handleSubmit(e: Event) {
    e.preventDefault();
    error = "";
    try {
      await createItem({ name, description });
      goto("/");
    } catch (err) {
      error = "Error al crear: " + (err as Error).message;
    }
  }
</script>

<h1>Nuevo Item</h1>

<form onsubmit={handleSubmit}>
  <label>
    Nombre
    <input bind:value={name} required />
  </label>
  <label>
    Descripción
    <textarea bind:value={description} required></textarea>
  </label>
  <button type="submit">Guardar</button>
  <a href="/">Cancelar</a>
</form>

{#if error}
  <p class="error">{error}</p>
{/if}

<style>
  form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    max-width: 400px;
  }
  label {
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }
  input, textarea {
    padding: 0.5rem;
    border: 1px solid #ccc;
    border-radius: 4px;
  }
  .error {
    color: #dc3545;
  }
</style>
