<script lang="ts">let { data, form } = $props();</script>
<section class="grid gap-4 lg:grid-cols-[360px,1fr]">
  <article class="card p-4">
    <h1 class="mb-3 text-xl font-bold">새 Admin 생성</h1>
    {#if form?.message}<p class="text-red-600">{form.message}</p>{/if}
    <form method="POST" class="grid gap-2">
      <input name="loginId" placeholder="login id" required />
      <input name="password" type="password" placeholder="password" required />
      <input name="nickname" placeholder="nickname" required />
      <input name="countryCode" value="KR" />
      <select name="languageCode"><option value="ko">ko</option><option value="en">en</option><option value="ja">ja</option></select>
      <button formaction="?/create" class="rounded bg-blue-600 px-3 py-2 text-white">생성</button>
    </form>
  </article>

  <article class="card p-4">
    <h2 class="mb-3 text-lg font-bold">Admins</h2>
    <ul class="space-y-2 text-sm">
      {#each data.admins as a}
        <li class="flex items-center justify-between border-b py-2">
          <span>{a.loginId} / {a.nickname} / {a.isActive ? 'active' : 'inactive'}</span>
          <form method="POST"><input type="hidden" name="adminId" value={a.id} /><button formaction="?/deactivate">비활성화</button></form>
        </li>
      {/each}
    </ul>
  </article>
</section>
