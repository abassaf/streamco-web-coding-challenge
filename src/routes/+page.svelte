<script lang="ts">
  import placeholderImg from '$assets/placeholder.png';
</script>

<svelte:head>
  <title>Streamco</title>
</svelte:head>

<h1 class="home-title">What do you want to watch?</h1>

<div class="home-tiles">
  <a href="/series" class="home-tile">
    <div class="home-tile-bg" style="background-image: url('{placeholderImg}'); background-color: #1a2a4a;"></div>
    <div class="home-tile-overlay"></div>
    <span class="home-tile-label">Series</span>
  </a>
  <a href="/movies" class="home-tile">
    <div class="home-tile-bg" style="background-image: url('{placeholderImg}'); background-color: #2a1a3a;"></div>
    <div class="home-tile-overlay"></div>
    <span class="home-tile-label">Movies</span>
  </a>
</div>
