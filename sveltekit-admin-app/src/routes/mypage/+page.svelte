<script lang="ts">let { data, form } = $props();</script>
<section class="grid gap-4 lg:grid-cols-2">
  <article class="card p-4">
    <h1 class="mb-3 text-xl font-bold">마이페이지</h1>
    {#if form?.message}<p class="text-red-600">{form.message}</p>{/if}
    <form method="POST" class="grid gap-2">
      <input name="nickname" value={data.admin?.nickname} />
      <input name="countryCode" value={data.admin?.countryCode} />
      <select name="languageCode" value={data.admin?.languageCode}><option value="ko">ko</option><option value="en">en</option><option value="ja">ja</option></select>
      <button formaction="?/profile" class="rounded bg-blue-600 px-3 py-2 text-white">저장</button>
    </form>
  </article>

  <article class="card p-4">
    <h2 class="mb-3 text-lg font-bold">보안</h2>
    <form method="POST" class="mb-3 grid gap-2">
      <input name="password" type="password" minlength="8" placeholder="새 비밀번호" />
      <button formaction="?/password" class="rounded bg-blue-600 px-3 py-2 text-white">비밀번호 변경</button>
    </form>
    <form method="POST" onsubmit={() => confirm('탈퇴 처리할까요?')}>
      <button formaction="?/withdraw" class="rounded border border-red-600 px-3 py-2 text-red-600">admin 탈퇴</button>
    </form>
  </article>
</section>
