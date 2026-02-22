<script lang="ts">
  let { data } = $props();
</script>

<section class="card p-5">
  {#if !data.board}
    <h1>게시판이 없습니다.</h1>
  {:else}
    <header class="mb-4 flex items-center justify-between">
      <h1 class="text-xl font-bold">{data.board.i18nKey}</h1>
      <a class="rounded bg-blue-600 px-3 py-2 text-white" href={`/boards/${data.board.id}/new`}>새 글 작성</a>
    </header>

    <ul class="space-y-2 text-sm">
      {#each data.posts as post}
        <li class="flex justify-between border-b border-slate-200 py-2 dark:border-slate-700">
          <a href={`/posts/${post.id}`}>{post.title}</a>
          <span>❤️ {post.likes}</span>
        </li>
      {/each}
    </ul>
  {/if}
</section>
