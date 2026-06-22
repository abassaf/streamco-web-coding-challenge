<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import type { FeedEntry } from '$lib/types/feed';
  import { fetchFeed } from '$lib/services/api';
  import { generateMetadata, getStanUrl } from '$lib/services/metadata';
  import type { EntryMetadata, Season, Episode } from '$lib/services/metadata';
  import placeholderImg from '$assets/placeholder.png';

  const title = $page.params.title;

  let allEntries: FeedEntry[] = [];
  let loading = true;
  let brokenImage = false;
  let expandedSeason: number | null = null;
  let expandedEpisode: { season: number; episode: number } | null = null;

  let metadata: EntryMetadata | null = null;

  $: entry = (() => {
    const decoded = decodeURIComponent(title);
    return allEntries.find(e => e.title.toLowerCase() === decoded.toLowerCase()) || null;
  })();

  $: if (entry && !metadata) {
    metadata = generateMetadata(entry);
    if (metadata.seasons && metadata.seasons.length > 0) {
      expandedSeason = 1;
    }
  }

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

  function handleImageError() {
    brokenImage = true;
  }

  function toggleSeason(num: number) {
    expandedSeason = expandedSeason === num ? null : num;
    expandedEpisode = null;
  }

  function toggleEpisode(season: number, episode: number) {
    expandedEpisode = expandedEpisode?.season === season && expandedEpisode?.episode === episode
      ? null
      : { season, episode };
  }

  $: posterUrl = entry?.images['Poster Art'].url || '';
  $: entryTitle = entry?.title || '';
  $: year = entry?.releaseYear || '';
  $: stanUrl = entryTitle ? getStanUrl(entryTitle) : '';
  $: seasons = metadata?.seasons || [];

  $: related = entry
    ? allEntries
        .filter(e => e.type === 'series' && e.title !== entry.title)
        .slice(0, 6)
    : [];
</script>

<svelte:head>
  <title>{entryTitle} - Streamco</title>
</svelte:head>

{#if loading}
  <div class="loading">
    <div class="spinner"></div>
    <p class="loading-text">Loading...</p>
  </div>
{:else if !entry}
  <div class="error-state">
    <div class="error-icon">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    </div>
    <p class="error-message">Title not found</p>
    <a href="/series" class="retry-button">Back to Series</a>
  </div>
{:else}
  <div class="detail-page">
    <a href="/series" class="detail-back">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="19" y1="12" x2="5" y2="12"></line>
        <polyline points="12 19 5 12 12 5"></polyline>
      </svg>
      Back
    </a>

    <div class="detail-hero">
      <div class="detail-hero-bg" style="background-image: url('{posterUrl}');"></div>
      <div class="detail-hero-overlay"></div>
    </div>

    <div class="detail-content">
      <div class="detail-poster-wrap">
        {#if brokenImage}
          <div class="detail-poster detail-poster--fallback">
            <img src={placeholderImg} alt="" class="detail-poster-fallback-img" />
          </div>
        {:else}
          <img
            class="detail-poster"
            src={posterUrl}
            alt={entryTitle}
            on:error={handleImageError}
          />
        {/if}
      </div>

      <div class="detail-info">
        <h1 class="detail-title">{entryTitle}</h1>

        <div class="detail-meta">
          <span class="detail-year">{year}</span>
          {#if metadata}
            <span class="detail-rating" title="{metadata.rating}/10">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              {metadata.rating}
            </span>
            <span class="detail-runtime">{metadata.runtime} min/ep</span>
            <span class="detail-content-rating">{metadata.contentRating}</span>
            <span class="detail-seasons-count">{seasons.length} Season{seasons.length !== 1 ? 's' : ''}</span>
            {#each metadata.genres as genre}
              <span class="detail-genre">{genre.name}</span>
            {/each}
          {/if}
        </div>

        {#if metadata}
          <p class="detail-tagline">"{metadata.tagline}"</p>
          <p class="detail-synopsis">{metadata.synopsis}</p>

          <div class="detail-actions">
            <a href={stanUrl} target="_blank" rel="noopener noreferrer" class="btn btn-primary">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="5 3 19 12 5 21 5 3"></polygon>
              </svg>
              Play S1:E1
            </a>
            <button class="btn btn-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
              </svg>
              My List
            </button>
          </div>

          {#if metadata.cast.length > 0}
            <div class="detail-cast">
              <h3 class="detail-section-title">Cast</h3>
              <div class="cast-list">
                {#each metadata.cast as member}
                  <div class="cast-member">
                    <div class="cast-avatar">{member.name.charAt(0)}</div>
                    <div class="cast-info">
                      <div class="cast-name">{member.name}</div>
                      <div class="cast-character">{member.character}</div>
                    </div>
                  </div>
                {/each}
              </div>
            </div>
          {/if}

          {#if seasons.length > 0}
            <div class="detail-seasons">
              <h3 class="detail-section-title">Episodes</h3>

              <div class="season-tabs">
                {#each seasons as season, sIdx}
                  <button
                    class="season-tab"
                    class:season-tab--active={expandedSeason === season.number}
                    on:click={() => toggleSeason(season.number)}
                  >
                    {season.title}
                    <span class="season-ep-count">{season.episodeCount} eps</span>
                  </button>
                {/each}
              </div>

              {#each seasons as season}
                {#if expandedSeason === season.number}
                  <div class="episode-list">
                    {#each season.episodes as episode}
                      <div class="episode-item">
                        <a href={stanUrl} target="_blank" rel="noopener noreferrer" class="episode-play-btn">
                          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <polygon points="5 3 19 12 5 21 5 3"></polygon>
                          </svg>
                        </a>
                        <div class="episode-info" on:click={() => toggleEpisode(season.number, episode.number)}>
                          <div class="episode-header">
                            <div class="episode-number">{episode.number}</div>
                            <div class="episode-title-wrap">
                              <div class="episode-title">{episode.title}</div>
                              <div class="episode-runtime">{episode.runtime}m</div>
                            </div>
                          </div>
                          {#if expandedEpisode?.season === season.number && expandedEpisode?.episode === episode.number}
                            <p class="episode-overview">{episode.overview}</p>
                          {/if}
                        </div>
                      </div>
                    {/each}
                  </div>
                {/if}
              {/each}
            </div>
          {/if}

          <div class="detail-details">
            <div class="detail-detail-row">
              <span class="detail-detail-label">Studio</span>
              <span class="detail-detail-value">{metadata.studio}</span>
            </div>
            <div class="detail-detail-row">
              <span class="detail-detail-label">Audio</span>
              <span class="detail-detail-value">{metadata.language}</span>
            </div>
            <div class="detail-detail-row">
              <span class="detail-detail-label">Votes</span>
              <span class="detail-detail-value">{metadata.voteCount.toLocaleString()}</span>
            </div>
          </div>
        {/if}

        {#if related.length > 0}
          <div class="related-section">
            <h2 class="related-title">More Like This</h2>
            <div class="related-grid">
              {#each related as rel}
                <a href="/series/{encodeURIComponent(rel.title)}" class="related-card">
                  <img
                    class="related-card-image"
                    src={rel.images['Poster Art'].url}
                    alt={rel.title}
                    loading="lazy"
                  />
                  <div class="related-card-title">{rel.title}</div>
                </a>
              {/each}
            </div>
          </div>
        {/if}
      </div>
    </div>
  </div>

{/if}

<style>
  .detail-page {
    position: relative;
    margin-top: -48px;
  }

  .detail-back {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--color-text-muted);
    font-size: 0.9rem;
    font-weight: 600;
    margin-bottom: 24px;
    padding-top: calc(var(--header-height) + 16px);
    transition: color 0.2s ease;
  }

  .detail-back:hover {
    color: var(--color-text);
  }

  .detail-hero {
    position: relative;
    z-index: -1;
    margin-left: calc(-1 * (100vw - var(--container-max)) / 2);
    margin-right: calc(-1 * (100vw - var(--container-max)) / 2);
    height: 500px;
    overflow: hidden;
  }

  @media (max-width: 1200px) {
    .detail-hero {
      margin-left: 0;
      margin-right: 0;
    }
  }

  .detail-hero-bg {
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center top;
    filter: blur(40px) brightness(0.3);
    transform: scale(1.1);
  }

  .detail-hero-overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(to bottom, rgba(11, 17, 33, 0.3) 0%, var(--color-bg) 100%);
  }

  .detail-content {
    display: grid;
    grid-template-columns: 280px 1fr;
    gap: 48px;
    padding-top: var(--header-height);
    margin-top: -200px;
    padding-bottom: 64px;
    position: relative;
    z-index: 10;
  }

  .detail-poster-wrap {
    position: relative;
  }

  .detail-poster {
    width: 100%;
    aspect-ratio: 2/3;
    object-fit: cover;
    border-radius: var(--radius);
    box-shadow: 0 8px 48px rgba(0, 0, 0, 0.5);
  }

  .detail-poster--fallback {
    width: 100%;
    aspect-ratio: 2/3;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: var(--color-bg-elevated);
    border-radius: var(--radius);
  }

  .detail-poster-fallback-img {
    width: 64px;
    height: 64px;
    opacity: 0.5;
  }

  .detail-info {
    padding-top: 8px;
  }

  .detail-title {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 16px;
    line-height: 1.2;
  }

  .detail-meta {
    display: flex;
    flex-wrap: wrap;
    margin-bottom: 16px;
    font-size: 0.9rem;
    color: var(--color-text-muted);
    line-height: 1.6;
  }

  .detail-year {
    color: var(--color-text-muted);
    font-size: 0.95rem;
  }

  .detail-rating {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    color: #f5c518;
    font-weight: 700;
    font-size: 0.95rem;
  }

  .detail-runtime,
  .detail-content-rating,
  .detail-seasons-count {
    color: var(--color-text-muted);
    font-size: 0.9rem;
  }

  .detail-genre {
    padding: 4px 12px;
    border: 1px solid var(--color-border);
    border-radius: 20px;
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  .detail-tagline {
    font-size: 1.1rem;
    font-style: italic;
    color: var(--color-text-muted);
    margin-bottom: 16px;
  }

  .detail-synopsis {
    font-size: 1rem;
    line-height: 1.7;
    color: var(--color-text);
    margin-bottom: 24px;
    max-width: 640px;
  }

  .detail-actions {
    display: flex;
    gap: 12px;
    margin-bottom: 32px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 12px 28px;
    border-radius: var(--radius);
    font-family: var(--font-family);
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.05em;
    cursor: pointer;
    border: none;
    transition: all 0.2s ease;
  }

  .btn-primary {
    background-color: var(--color-accent);
    color: white;
  }

  .btn-primary:hover {
    background-color: var(--color-accent-hover);
    transform: scale(1.02);
  }

  .btn-secondary {
    background-color: rgba(255, 255, 255, 0.1);
    color: white;
  }

  .btn-secondary:hover {
    background-color: rgba(255, 255, 255, 0.2);
  }

  .detail-cast {
    margin-bottom: 32px;
  }

  .detail-section-title {
    font-size: 1.1rem;
    font-weight: 600;
    margin-bottom: 16px;
    color: var(--color-text);
  }

  .cast-list {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .cast-member {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .cast-avatar {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    background-color: var(--color-bg-elevated);
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 1rem;
    color: var(--color-accent);
    flex-shrink: 0;
  }

  .cast-name {
    font-size: 0.9rem;
    font-weight: 600;
  }

  .cast-character {
    font-size: 0.8rem;
    color: var(--color-text-muted);
  }

  .detail-seasons {
    margin-bottom: 32px;
  }

  .season-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 24px;
    flex-wrap: wrap;
  }

  .season-tab {
    padding: 8px 16px;
    border-radius: var(--radius);
    background: var(--color-bg-elevated);
    border: 1px solid var(--color-border);
    color: var(--color-text-muted);
    font-family: var(--font-family);
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2px;
  }

  .season-tab:hover {
    border-color: var(--color-accent);
    color: var(--color-text);
  }

  .season-tab--active {
    border-color: var(--color-accent);
    color: var(--color-text);
    background: rgba(0, 164, 188, 0.1);
  }

  .season-ep-count {
    font-size: 0.7rem;
    font-weight: 400;
    opacity: 0.7;
  }

  .episode-list {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .episode-item {
    display: flex;
    gap: 16px;
    padding: 16px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .episode-play-btn {
    background: none;
    border: none;
    color: var(--color-text-muted);
    cursor: pointer;
    padding: 8px;
    flex-shrink: 0;
    transition: color 0.2s ease;
    display: flex;
    align-items: center;
  }

  .episode-play-btn:hover {
    color: var(--color-accent);
  }

  .episode-info {
    flex: 1;
    cursor: pointer;
  }

  .episode-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .episode-number {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-muted);
    width: 24px;
    text-align: center;
    flex-shrink: 0;
  }

  .episode-title-wrap {
    flex: 1;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .episode-title {
    font-size: 0.95rem;
    font-weight: 600;
  }

  .episode-runtime {
    font-size: 0.8rem;
    color: var(--color-text-muted);
    flex-shrink: 0;
  }

  .episode-overview {
    margin-top: 8px;
    font-size: 0.85rem;
    line-height: 1.6;
    color: var(--color-text-muted);
  }

  .detail-details {
    border-top: 1px solid var(--color-border);
    padding-top: 24px;
  }

  .detail-detail-row {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  }

  .detail-detail-label {
    color: var(--color-text-muted);
    font-size: 0.9rem;
  }

  .detail-detail-value {
    font-size: 0.9rem;
    font-weight: 500;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.9);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 24px;
  }

  .modal-content {
    background: var(--color-bg);
    border-radius: 8px;
    width: 100%;
    max-width: 900px;
    overflow: hidden;
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 20px;
    border-bottom: 1px solid var(--color-border);
  }

  .modal-title {
    font-size: 1rem;
    font-weight: 600;
  }

  .modal-close {
    background: none;
    border: none;
    color: var(--color-text-muted);
    cursor: pointer;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s ease;
  }

  .modal-close:hover {
    color: var(--color-text);
  }

  .video-player {
    aspect-ratio: 16/9;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .video-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    color: var(--color-text-muted);
  }

  .video-placeholder-text {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text);
  }

  .video-placeholder-sub {
    font-size: 0.9rem;
  }

  @media (max-width: 768px) {
    .detail-content {
      grid-template-columns: 1fr;
      gap: 24px;
      padding-top: var(--header-height);
      margin-top: -150px;
    }

    .detail-poster-wrap {
      max-width: 200px;
      margin: 0 auto;
    }

    .detail-title {
      font-size: 1.8rem;
    }

    .detail-hero {
      height: 400px;
      margin-top: calc(-1 * var(--header-height) - 48px - 16px);
    }

    .detail-actions {
      flex-direction: column;
    }

    .btn {
      justify-content: center;
    }

    .season-tabs {
      gap: 6px;
    }

    .season-tab {
      padding: 6px 12px;
      font-size: 0.8rem;
    }
  }

  @media (max-width: 480px) {
    .detail-title {
      font-size: 1.5rem;
    }

    .detail-meta {
      gap: 6px;
    }

    .detail-year,
    .detail-rating,
    .detail-runtime,
    .detail-content-rating,
    .detail-seasons-count {
      font-size: 0.8rem;
    }

    .detail-runtime,
    .detail-content-rating {
      display: none;
    }

    .detail-genre {
      font-size: 0.7rem;
      padding: 3px 8px;
    }

    .detail-synopsis {
      font-size: 0.9rem;
    }

    .episode-header {
      gap: 8px;
    }

    .episode-title {
      font-size: 0.85rem;
    }
  }

  .related-section {
    margin-top: 48px;
    border-top: 1px solid var(--color-border);
    padding-top: 32px;
  }

  .related-title {
    font-size: 1.4rem;
    font-weight: 700;
    margin-bottom: 20px;
  }

  .related-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 1rem;
  }

  .related-card {
    border-radius: var(--radius);
    overflow: hidden;
    background-color: var(--color-bg-elevated);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
    display: block;
    text-decoration: none;
    color: inherit;
  }

  .related-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }

  .related-card-image {
    width: 100%;
    aspect-ratio: 2/3;
    object-fit: cover;
    display: block;
  }

  .related-card-title {
    padding: 0.6rem;
    font-weight: 500;
    font-size: 0.85rem;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.3;
  }
</style>
