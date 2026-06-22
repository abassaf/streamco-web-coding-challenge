<script lang="ts">
  import { onMount } from 'svelte';
  import type { FeedEntry } from '$lib/types/feed';
  import { fetchFeed, filterEntries } from '$lib/services/api';
  import placeholderImg from '$assets/placeholder.png';

  let entries: FeedEntry[] = [];
  let loading = true;
  let error: string | null = null;
  let brokenImages: Set<number> = new Set();

  function handleImageError(idx: number) {
    brokenImages = new Set(brokenImages).add(idx);
  }

  async function load() {
    loading = true;
    error = null;
    brokenImages = new Set();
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
    {#each entries as entry, idx}
      <a href="/series/{encodeURIComponent(entry.title)}" class="entry-card">
        {#if brokenImages.has(idx)}
          <div class="entry-card-image entry-card-image--fallback">
            <img src={placeholderImg} alt="" class="entry-card-fallback-img" />
          </div>
        {:else}
          <img
            class="entry-card-image"
            src={entry.images['Poster Art'].url}
            alt={entry.title}
            loading="lazy"
            on:error={() => handleImageError(idx)}
          />
        {/if}
        <div class="entry-card-title">{entry.title}</div>
      </a>
    {/each}
  </div>
{/if}
