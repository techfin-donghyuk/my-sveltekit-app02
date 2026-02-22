<script lang="ts">
  let { data, form } = $props();
</script>

<section class="card mx-auto max-w-xl p-5">
  <h1 class="mb-4 text-xl font-bold">회원가입</h1>
  {#if form?.message}<p class="mb-3 text-sm text-red-600">{form.message}</p>{/if}

  <form method="POST" class="grid gap-3">
    <label>이메일 <input class="w-full" type="email" name="email" required /></label>
    <label>비밀번호 <input class="w-full" type="password" name="password" required minlength="8" /></label>
    <label>닉네임 <input class="w-full" type="text" name="nickname" required /></label>
    <label>국가코드 <input class="w-full" type="text" name="countryCode" value="KR" required maxlength="2" /></label>
    <label>언어
      <select class="w-full" name="languageCode">
        <option value="ko">한국어</option>
        <option value="en">English</option>
        <option value="ja">日本語</option>
      </select>
    </label>

    <input type="hidden" name="captchaId" value={data.captchaId} />
    <img src={`/captcha/signup?id=${data.captchaId}`} alt="captcha" class="h-10 w-[130px] rounded border" />
    <label>Captcha 답 <input class="w-full" type="text" name="captchaAnswer" required /></label>

    <button class="rounded bg-blue-600 px-3 py-2 text-white">가입하기</button>
  </form>
</section>
