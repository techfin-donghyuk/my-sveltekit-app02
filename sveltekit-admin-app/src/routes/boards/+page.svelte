<script lang="ts">let { data } = $props();</script>
<section class="card p-4">
  <h1 class="mb-3 text-xl font-bold">Boards</h1>
  <form method="POST" class="mb-4 flex gap-2">
    <input name="i18nKey" placeholder="board.i18n.key" required />
    <button formaction="?/create" class="rounded bg-blue-600 px-3 py-2 text-white">생성</button>
  </form>
  <ul class="space-y-2 text-sm">
    {#each data.boards as b}
      <li class="flex items-center justify-between border-b py-2">
        <span>#{b.id} {b.i18nKey} ({b.isActive ? 'active' : 'inactive'})</span>
        <form method="POST"><input type="hidden" name="id" value={b.id} /><button formaction="?/deactivate">비활성화</button></form>
      </li>
    {/each}
  </ul>
</section>
