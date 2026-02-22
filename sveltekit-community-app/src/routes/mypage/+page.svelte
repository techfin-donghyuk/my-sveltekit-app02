<script lang="ts">
  let { data, form } = $props();
</script>

<section class="grid gap-4 lg:grid-cols-2">
  <article class="card p-5">
    <h1 class="mb-3 text-xl font-bold">마이페이지</h1>
    {#if form?.message}<p class="mb-3 text-sm text-red-600">{form.message}</p>{/if}
    <form method="POST" class="grid gap-3">
      <label>닉네임 <input class="w-full" name="nickname" value={data.member?.nickname} /></label>
      <label>국가코드 <input class="w-full" name="countryCode" value={data.member?.countryCode} /></label>
      <label>언어
        <select class="w-full" name="languageCode" value={data.member?.languageCode}>
          <option value="ko">한국어</option>
          <option value="en">English</option>
          <option value="ja">日本語</option>
        </select>
      </label>
      <button class="rounded bg-blue-600 px-3 py-2 text-white" formaction="?/profile">프로필 저장</button>
    </form>
  </article>

  <article class="card p-5">
    <h2 class="mb-3 text-lg font-bold">보안 설정</h2>
    <form method="POST" class="mb-4 grid gap-3">
      <label>새 비밀번호 <input class="w-full" name="password" type="password" minlength="8" /></label>
      <button class="rounded bg-blue-600 px-3 py-2 text-white" formaction="?/password">비밀번호 변경</button>
    </form>

    <form method="POST" onsubmit={() => confirm('정말 탈퇴하시겠습니까?')}>
      <button class="rounded border border-red-600 px-3 py-2 text-red-600" formaction="?/withdraw">회원 탈퇴</button>
    </form>
  </article>
</section>
