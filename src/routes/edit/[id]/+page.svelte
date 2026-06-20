<script lang="ts">
  import { onMount } from "svelte";
  import { getItem, updateItem } from "$lib/itemService";
  import { goto } from "$app/navigation";
  import type { Item } from "$lib/types";
  import { page } from "$app/stores";

  let item = $state<Item | null>(null);
  let name = $state("");
  let description = $state("");
  let loading = $state(true);
  let error = $state("");

  onMount(async () => {
    const id = $page.params.id;
    if (!id) { error = "ID no válido"; loading = false; return; }
    const data = await getItem(id);
    if (!data) {
      error = "Item no encontrado";
      loading = false;
      return;
    }
    item = data;
    name = data.name;
    description = data.description;
    loading = false;
  });

  async function handleSubmit(e: Event) {
    e.preventDefault();
    if (!item?.id) return;
    error = "";
    try {
      await updateItem(item.id, { name, description });
      goto("/");
    } catch (err) {
      error = "Error al actualizar: " + (err as Error).message;
    }
  }
</script>

<h1>Editar Item</h1>

{#if loading}
  <p>Cargando...</p>
{:else if error && !item}
  <p class="error">{error}</p>
  <a href="/">Volver</a>
{:else}
  <form onsubmit={handleSubmit}>
    <label>
      Nombre
      <input bind:value={name} required />
    </label>
    <label>
      Descripción
      <textarea bind:value={description} required></textarea>
    </label>
    <button type="submit">Actualizar</button>
    <a href="/">Cancelar</a>
  </form>
{/if}

{#if error && item}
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
