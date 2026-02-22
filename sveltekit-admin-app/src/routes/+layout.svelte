<script lang="ts">
  import './layout.css';
  let { data, children } = $props();

  function toggleTheme() {
    const html = document.documentElement;
    const dark = html.classList.toggle('dark');
    document.cookie = `theme=${dark ? 'dark' : 'light'}; path=/; max-age=31536000`;
  }
</script>

<svelte:head>
  <script>
    const theme = document.cookie.split('; ').find((v) => v.startsWith('theme='))?.split('=')[1];
    if (theme === 'dark') document.documentElement.classList.add('dark');
  </script>
</svelte:head>

<div class="mx-auto max-w-7xl px-4 pb-16 pt-6">
  <header class="card mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-3">
    <a href="/" class="font-bold">Admin App</a>
    <nav class="flex flex-wrap gap-3 text-sm">
      <a href="/members">members</a>
      <a href="/admins">admins</a>
      <a href="/boards">boards</a>
      <a href="/posts">posts</a>
      <a href="/notices">notices</a>
      <a href="/images">images</a>
      <a href="/ips">ip lists</a>
      <a href="/mypage">mypage</a>
      {#if data.admin}
        <form method="POST" action="/auth/logout"><button class="rounded bg-slate-900 px-3 py-1 text-white dark:bg-slate-100 dark:text-slate-900">logout</button></form>
      {:else}
        <a href="/auth/login">login</a>
      {/if}
      <button type="button" onclick={toggleTheme} class="rounded border px-2 py-1">테마</button>
    </nav>
  </header>
  {@render children()}
</div>
