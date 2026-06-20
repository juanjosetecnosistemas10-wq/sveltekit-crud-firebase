<script lang="ts">
  import { onMount } from "svelte";
  import { getItems, deleteItem } from "$lib/itemService";
  import type { Item } from "$lib/types";

  let items = $state<Item[]>([]);
  let loading = $state(true);

  onMount(async () => {
    items = await getItems();
    loading = false;
  });

  async function handleDelete(id: string) {
    if (!confirm("Eliminar este item?")) return;
    await deleteItem(id);
    items = items.filter((i) => i.id !== id);
  }
</script>

<h1>Items</h1>

{#if loading}
  <p>Cargando...</p>
{:else if items.length === 0}
  <p>No hay items. <a href="/create">Crea uno</a></p>
{:else}
  <table>
    <thead>
      <tr>
        <th>Nombre</th>
        <th>Descripción</th>
        <th>Acciones</th>
      </tr>
    </thead>
    <tbody>
      {#each items as item (item.id)}
        <tr>
          <td>{item.name}</td>
          <td>{item.description}</td>
          <td>
            <a href="/edit/{item.id}">Editar</a>
            <button onclick={() => handleDelete(item.id!)}>Eliminar</button>
          </td>
        </tr>
      {/each}
    </tbody>
  </table>
{/if}

<style>
  table {
    width: 100%;
    border-collapse: collapse;
  }
  th, td {
    padding: 0.5rem;
    text-align: left;
    border-bottom: 1px solid #ddd;
  }
  button {
    margin-left: 0.5rem;
    background: #dc3545;
    color: #fff;
    border: none;
    padding: 0.25rem 0.5rem;
    cursor: pointer;
  }
</style>
