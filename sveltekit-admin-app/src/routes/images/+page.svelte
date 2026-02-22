<script lang="ts">let { data } = $props();</script>
<section class="card p-4">
  <h1 class="mb-3 text-xl font-bold">Images</h1>
  <ul class="space-y-2 text-sm">
    {#each data.images as img}
      <li class="flex flex-wrap items-center gap-2 border-b py-2">
        <span class="font-mono text-xs">{img.id}</span>
        <span>{img.storagePath}</span>
        <span>{img.isActive ? 'active' : 'inactive'}</span>
        <form method="POST"><input type="hidden" name="id" value={img.id} /><button formaction="?/softDelete">soft</button></form>
        <form method="POST" onsubmit={() => confirm('hard delete?')}><input type="hidden" name="id" value={img.id} /><button formaction="?/hardDelete">hard</button></form>
      </li>
    {/each}
  </ul>
</section>
