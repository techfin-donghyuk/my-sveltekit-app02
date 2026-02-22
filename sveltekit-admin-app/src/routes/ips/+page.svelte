<script lang="ts">let { data } = $props();</script>
<section class="grid gap-4 lg:grid-cols-2">
  <article class="card p-4">
    <h1 class="mb-3 text-xl font-bold">admin allowlist</h1>
    <form method="POST" class="mb-3 flex gap-2"><input name="ip" placeholder="1.2.3.4" /><button formaction="?/addAllow">추가</button></form>
    <ul class="space-y-1 text-sm">
      {#each data.allowlist as item}
        <li class="flex justify-between border-b py-1"><span>{item.ip}</span><form method="POST"><input type="hidden" name="id" value={item.id} /><button formaction="?/removeAllow">삭제</button></form></li>
      {/each}
    </ul>
  </article>

  <article class="card p-4">
    <h2 class="mb-3 text-xl font-bold">community denylist</h2>
    <form method="POST" class="mb-3 flex gap-2"><input name="ip" placeholder="1.2.3.4" /><button formaction="?/addDeny">추가</button></form>
    <ul class="space-y-1 text-sm">
      {#each data.denylist as item}
        <li class="flex justify-between border-b py-1"><span>{item.ip}</span><form method="POST"><input type="hidden" name="id" value={item.id} /><button formaction="?/removeDeny">삭제</button></form></li>
      {/each}
    </ul>
  </article>
</section>
