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

<div class="mx-auto max-w-6xl px-4 pb-16 pt-6">
  <header class="card mb-5 flex flex-wrap items-center justify-between gap-4 px-4 py-3">
    <a href="/" class="text-lg font-bold">Community App</a>
    <nav class="flex flex-wrap gap-3 text-sm">
      <a href="/">홈</a>
      <a href="/mypage">마이페이지</a>
      {#if data.member}
        <form method="POST" action="/auth/logout" class="inline">
          <button class="rounded bg-slate-900 px-3 py-1 text-white dark:bg-slate-100 dark:text-slate-900">로그아웃</button>
        </form>
      {:else}
        <a href="/auth/login">로그인</a>
        <a href="/auth/signup">회원가입</a>
      {/if}
      <button type="button" onclick={toggleTheme} class="rounded border px-2 py-1">테마</button>
    </nav>
  </header>

  {@render children()}
</div>
