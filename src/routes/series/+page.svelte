<script lang="ts">
  import { onMount } from 'svelte';
  import type { FeedEntry } from '$lib/types/feed';
  import { fetchFeed, filterEntries } from '$lib/services/api';

  let entries: FeedEntry[] = [];
  let loading = true;
  let error: string | null = null;

  async function load() {
    loading = true;
    error = null;
    try {
      const data = await fetchFeed();
      entries = filterEntries(data.entries, 'series');
    } catch (e) {
      error = e instanceof Error ? e.message : 'An error occurred';
    } finally {
      loading = false;
    }
  }

  onMount(load);
</script>

<svelte:head>
  <title>Series - Streamco</title>
</svelte:head>

<h1 class="page-title">Series</h1>

{#if loading}
  <div class="loading">
    <div class="spinner"></div>
    <p class="loading-text">Loading...</p>
  </div>
{:else if error}
  <div class="error-state">
    <div class="error-icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    </div>
    <p class="error-message">{error}</p>
    <button class="retry-button" on:click={load}>Try Again</button>
  </div>
{:else}
  <div class="entries-grid">
    {#each entries as entry}
      <div class="entry-card">
        <img
          class="entry-card-image"
          src={entry.images['Poster Art'].url}
          alt={entry.title}
          loading="lazy"
        />
        <div class="entry-card-title">{entry.title}</div>
      </div>
    {/each}
  </div>
{/if}
