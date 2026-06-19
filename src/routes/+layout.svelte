<script lang="ts">
  import Header from '$lib/components/Header.svelte';
  import Footer from '$lib/components/Footer.svelte';
  import { page } from '$app/stores';
  import '../app.css';
</script>

{#if $page}
  <Header currentPage={$page.url.pathname.replace('/', '') || 'home'} />
{/if}

<main class="main">
  <div class="container">
    <slot />
  </div>
</main>

<Footer />
