<script lang="ts">
  export let currentPage: string;
  let searchOpen = false;
  let query = '';

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' && query.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(query.trim())}`;
    }
    if (e.key === 'Escape') {
      searchOpen = false;
      query = '';
    }
  }

  function toggleSearch() {
    searchOpen = !searchOpen;
    if (!searchOpen) query = '';
  }
</script>

<header class="header">
  <div class="header-inner">
    <a href="/" class="logo">
      <svg viewBox="0 0 140 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="6" y="24" fill="white" font-family="Raleway, sans-serif" font-weight="700" font-size="22" letter-spacing="2">STREAMCO</text>
      </svg>
    </a>
    <nav class="nav">
      <a href="/" class="nav-link" class:active={currentPage === 'home'}>Home</a>
      <a href="/series" class="nav-link" class:active={currentPage === 'series'}>Series</a>
      <a href="/movies" class="nav-link" class:active={currentPage === 'movies'}>Movies</a>
    </nav>
    <div class="header-actions">
      {#if searchOpen}
        <div class="search-bar">
          <input
            type="text"
            placeholder="Search titles..."
            bind:value={query}
            on:keydown={handleKeydown}
            on:focus
            on:blur={() => {}}
          />
          <button class="search-close" on:click={toggleSearch}>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      {:else}
        <button class="search-toggle" on:click={toggleSearch}>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
        </button>
      {/if}
    </div>
  </div>
</header>

<style>
  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    background-color: var(--color-bg);
    border-bottom: 1px solid var(--color-border);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
  }

  .header-inner {
    max-width: var(--container-max);
    margin: 0 auto;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 2rem;
  }

  .logo {
    flex-shrink: 0;
  }

  .nav {
    display: flex;
    gap: 1.5rem;
    flex: 1;
  }

  .nav-link {
    color: var(--color-text-muted);
    text-decoration: none;
    font-weight: 500;
    font-size: 0.95rem;
    transition: color 0.2s;
    white-space: nowrap;
  }

  .nav-link:hover,
  .nav-link.active {
    color: var(--color-text);
  }

  .header-actions {
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }

  .search-toggle {
    background: none;
    border: none;
    color: var(--color-text-muted);
    cursor: pointer;
    width: 44px;
    height: 44px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s, background-color 0.2s;
  }

  .search-toggle:hover {
    color: var(--color-text);
    background-color: var(--color-bg-elevated);
  }

  .search-bar {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background-color: var(--color-bg-elevated);
    border: 1px solid var(--color-border);
    border-radius: var(--radius);
    padding: 0.4rem 0.75rem;
    min-width: 220px;
  }

  .search-bar input {
    background: none;
    border: none;
    outline: none;
    color: var(--color-text);
    font-size: 0.9rem;
    width: 100%;
  }

  .search-bar input::placeholder {
    color: var(--color-text-muted);
  }

  .search-close {
    background: none;
    border: none;
    color: var(--color-text-muted);
    cursor: pointer;
    padding: 0.2rem;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;
  }

  .search-close:hover {
    color: var(--color-text);
  }

  @media (max-width: 640px) {
    .header-inner {
      padding: 0.75rem 0.75rem;
      gap: 0.75rem;
    }
    .nav {
      gap: 0.75rem;
    }
    .nav-link {
      font-size: 0.8rem;
    }
    .logo svg {
      height: 24px;
    }
    .search-bar {
      min-width: 0;
      width: 100%;
      max-width: 100%;
    }
    .header-actions {
      flex: 1;
      justify-content: flex-end;
    }
  }

  @media (max-width: 480px) {
    .header-inner {
      padding: 0.5rem 0.5rem;
      gap: 0.5rem;
    }
    .nav {
      gap: 0.5rem;
    }
    .nav-link {
      font-size: 0.7rem;
      letter-spacing: 0.02em;
    }
    .logo svg {
      height: 20px;
    }
  }
</style>
