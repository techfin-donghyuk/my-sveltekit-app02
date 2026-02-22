<script lang="ts">
  let { data } = $props();
</script>

<section class="grid gap-5 lg:grid-cols-[260px,1fr]">
  <aside class="card p-4">
    <h2 class="mb-3 text-sm font-semibold">게시판</h2>
    <ul class="space-y-2 text-sm">
      {#each data.boards as board}
        <li><a class="underline" href={`/boards/${board.id}`}>{board.i18nKey}</a></li>
      {/each}
    </ul>
  </aside>

  <article class="card p-4">
    <h1 class="mb-3 text-xl font-bold">최신 글</h1>
    <ul class="space-y-2 text-sm">
      {#each data.latestPosts as post}
        <li class="flex justify-between gap-3 border-b border-slate-200 py-2 dark:border-slate-700">
          <a href={`/posts/${post.id}`}>{post.title}</a>
          <span>❤️ {post.likes}</span>
        </li>
      {/each}
    </ul>
  </article>
</section>
