<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import type { FeedEntry } from '$lib/types/feed';
  import { fetchFeed } from '$lib/services/api';
  import placeholderImg from '$assets/placeholder.png';

  const query = $page.url.searchParams.get('q') || '';

  let allEntries: FeedEntry[] = [];
  let loading = true;
  let brokenImages = new Set<number>();

  $: results = query
    ? allEntries.filter(e =>
        e.title.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  onMount(async () => {
    try {
      const data = await fetchFeed();
      allEntries = data.entries;
    } catch {
      // fallback
    } finally {
      loading = false;
    }
  });

  function handleImageError(idx: number) {
    brokenImages = new Set(brokenImages).add(idx);
  }
</script>

<svelte:head>
  <title>Search: {query} - Streamco</title>
</svelte:head>

<div class="search-page">
  <div class="search-header">
    <h1 class="search-title">Search results for "{query}"</h1>
    <p class="search-count">{results.length} result{results.length !== 1 ? 's' : ''} found</p>
  </div>

  {#if !loading && results.length === 0}
    <div class="no-results">
      <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>
      <p>No titles match your search.</p>
      <a href="/" class="back-link">Browse all content</a>
    </div>
  {/if}

  <div class="entries-grid">
    {#each results as entry, idx}
      <a href="{entry.type === 'movie' ? '/movies/' : '/series/'}{encodeURIComponent(entry.title)}" class="entry-card">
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
</div>

<style>
  .search-page {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: 2rem 1.5rem 4rem;
  }

  .search-header {
    margin-bottom: 2rem;
  }

  .search-title {
    font-size: 1.75rem;
    font-weight: 700;
    margin: 0 0 0.5rem;
    color: var(--color-text);
  }

  .search-count {
    color: var(--color-text-muted);
    font-size: 0.95rem;
    margin: 0;
  }

  .no-results {
    text-align: center;
    padding: 4rem 1rem;
    color: var(--color-text-muted);
  }

  .no-results svg {
    margin-bottom: 1rem;
    opacity: 0.4;
  }

  .no-results p {
    font-size: 1.1rem;
    margin: 0 0 1rem;
  }

  .back-link {
    color: var(--color-accent);
    text-decoration: none;
    font-weight: 500;
  }

  .back-link:hover {
    text-decoration: underline;
  }

  .entries-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 1.5rem;
  }

  .entry-card {
    border-radius: var(--radius);
    overflow: hidden;
    background-color: var(--color-bg-elevated);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    display: block;
    text-decoration: none;
    color: inherit;
  }

  .entry-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .entry-card-image {
    width: 100%;
    aspect-ratio: 2 / 3;
    object-fit: cover;
    display: block;
  }

  .entry-card-image--fallback {
    width: 100%;
    aspect-ratio: 2 / 3;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-bg);
  }

  .entry-card-fallback-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .entry-card-title {
    padding: 0.75rem;
    font-weight: 500;
    font-size: 0.9rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.3;
  }

  @media (max-width: 640px) {
    .search-page {
      padding: 1.5rem 1rem 3rem;
    }
    .entries-grid {
      grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
      gap: 1rem;
    }
  }
</style>
