<script lang="ts">
  export let currentPage: string;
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
  </div>
</header>
