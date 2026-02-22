<script lang="ts">let { data } = $props();</script>
<section class="card p-4">
  <h1 class="mb-3 text-xl font-bold">Posts</h1>
  <form method="GET" class="mb-4 flex gap-2">
    <select name="boardId">
      <option value="">all boards</option>
      {#each data.boards as b}
        <option value={b.id} selected={String(b.id) === String(data.boardId)}>{b.i18nKey}</option>
      {/each}
    </select>
    <button class="rounded border px-3 py-2">필터</button>
  </form>

  <div class="overflow-x-auto text-sm">
    <table class="min-w-full">
      <thead><tr><th>ID</th><th>title</th><th>status</th><th></th></tr></thead>
      <tbody>
        {#each data.posts as p}
          <tr class="border-t">
            <td>{p.id}</td>
            <td>{p.title}</td>
            <td>{p.status}</td>
            <td><form method="POST"><input type="hidden" name="postId" value={p.id} /><button formaction="?/softDelete">soft delete</button></form></td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>
