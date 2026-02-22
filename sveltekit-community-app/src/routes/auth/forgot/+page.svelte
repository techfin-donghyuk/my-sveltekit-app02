<script lang="ts">
  let { data, form } = $props();
</script>

<section class="card mx-auto max-w-md p-5">
  <h1 class="mb-4 text-xl font-bold">비밀번호 재설정</h1>

  {#if form?.message}<p class="mb-3 text-sm text-red-600">{form.message}</p>{/if}
  {#if form?.done}<p class="mb-3 text-sm text-green-700">입력한 이메일로 재설정 링크를 보냈습니다.</p>{/if}

  <form method="POST" class="grid gap-3">
    <label>이메일 <input class="w-full" type="email" name="email" required /></label>
    <input type="hidden" name="captchaId" value={data.captchaId} />
    <img src={`/captcha/password-reset?id=${data.captchaId}`} alt="captcha" class="h-10 w-[130px] rounded border" />
    <label>Captcha 답 <input class="w-full" type="text" name="captchaAnswer" required /></label>
    <button class="rounded bg-blue-600 px-3 py-2 text-white">재설정 메일 발송</button>
  </form>
</section>
