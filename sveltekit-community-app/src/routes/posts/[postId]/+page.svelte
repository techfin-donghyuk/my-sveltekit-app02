<script lang="ts">
  let { data, form } = $props();
</script>

{#if !data.post}
  <section class="card p-5">글을 찾을 수 없습니다.</section>
{:else}
  <article class="card p-5">
    <header class="mb-4 flex items-center justify-between">
      <h1 class="text-2xl font-bold">{data.post.title}</h1>
      <a class="underline" href={`/posts/${data.post.id}/edit`}>수정</a>
    </header>

    <div class="prose prose-slate max-w-none dark:prose-invert">{@html data.post.bodyMarkdown.replace(/\n/g, '<br/>')}</div>

    <div class="mt-6 flex items-center gap-3">
      <form method="POST">
        <button class="rounded border px-3 py-2" formaction="?/like">❤️ 좋아요 ({data.post.likes})</button>
      </form>
      <form method="POST" onsubmit={() => confirm('삭제할까요?')}>
        <button class="rounded border px-3 py-2 text-red-600" formaction="?/delete">삭제</button>
      </form>
      {#if form?.message}<span class="text-sm text-red-600">{form.message}</span>{/if}
    </div>
  </article>
{/if}
