<script lang="ts">
  import { onMount } from 'svelte';
  import type { FeedEntry } from '$lib/types/feed';
  import { fetchFeed, filterEntries } from '$lib/services/api';

  let seriesImage = '';
  let moviesImage = '';

  onMount(async () => {
    try {
      const data = await fetchFeed();
      const series = filterEntries(data.entries, 'series');
      const movies = filterEntries(data.entries, 'movie');
      if (series.length > 0) {
        seriesImage = series[0].images['Poster Art'].url;
      }
      if (movies.length > 0) {
        moviesImage = movies[0].images['Poster Art'].url;
      }
    } catch {
      // Use fallback colors only
    }
  });
</script>

<svelte:head>
  <title>Streamco</title>
</svelte:head>

<h1 class="home-title">What do you want to watch?</h1>

<div class="home-tiles">
  <a href="/series" class="home-tile">
    <div class="home-tile-bg" style="background-image: {seriesImage ? `url('${seriesImage}')` : 'none'}; background-color: #1a2a4a;"></div>
    <div class="home-tile-overlay"></div>
    <span class="home-tile-label">Series</span>
  </a>
  <a href="/movies" class="home-tile">
    <div class="home-tile-bg" style="background-image: {moviesImage ? `url('${moviesImage}')` : 'none'}; background-color: #2a1a3a;"></div>
    <div class="home-tile-overlay"></div>
    <span class="home-tile-label">Movies</span>
  </a>
</div>
