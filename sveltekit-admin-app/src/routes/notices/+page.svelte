<script lang="ts">let { data } = $props();</script>
<section class="grid gap-4 lg:grid-cols-[420px,1fr]">
  <article class="card p-4">
    <h1 class="mb-3 text-xl font-bold">공지 생성</h1>
    <form method="POST" class="grid gap-2">
      <select name="languageCode"><option value="ko">ko</option><option value="en">en</option><option value="ja">ja</option></select>
      <select name="status"><option value="draft">draft</option><option value="published">published</option></select>
      <input name="title" placeholder="title" required />
      <textarea name="bodyMarkdown" class="h-52" placeholder="markdown" required></textarea>
      <button formaction="?/createNotice" class="rounded bg-blue-600 px-3 py-2 text-white">생성</button>
    </form>
  </article>

  <article class="card p-4">
    <h2 class="mb-3 text-lg font-bold">공지/번역 목록</h2>
    <ul class="space-y-3 text-sm">
      {#each data.notices as n}
        <li class="rounded border p-3">
          <div class="mb-2 flex items-center justify-between"><strong>{n.id}</strong><span>{n.status}</span></div>
          <form method="POST" class="mb-2"><input type="hidden" name="noticeId" value={n.id} /><button formaction="?/deleteNotice">soft delete</button></form>
          {#each data.translations.filter((t) => t.noticeId === n.id) as t}
            <form method="POST" class="mb-2 grid gap-1 rounded border p-2">
              <input type="hidden" name="id" value={t.id} />
              <input name="title" value={t.title} />
              <textarea name="bodyMarkdown" class="h-24">{t.bodyMarkdown}</textarea>
              <button formaction="?/updateTranslation">번역 저장 ({t.languageCode})</button>
            </form>
          {/each}
        </li>
      {/each}
    </ul>
  </article>
</section>
