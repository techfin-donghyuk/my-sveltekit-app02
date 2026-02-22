<script lang="ts">
  let { data, form } = $props();
</script>

<section class="card mx-auto max-w-3xl p-5">
  <h1 class="mb-3 text-xl font-bold">새 글 작성 ({data.board?.i18nKey})</h1>
  {#if form?.message}<p class="mb-3 text-sm text-red-600">{form.message}</p>{/if}
  <form method="POST" class="grid gap-3">
    <label>제목 <input class="w-full" name="title" required /></label>
    <label>상태
      <select name="status" class="w-full">
        <option value="draft">임시저장</option>
        <option value="published">공개</option>
      </select>
    </label>
    <label>본문(Markdown) <textarea class="h-80 w-full" name="bodyMarkdown" required></textarea></label>
    <button class="rounded bg-blue-600 px-3 py-2 text-white">저장</button>
  </form>
</section>
