<script lang="ts">
  let { form } = $props();
</script>

<section class="card mx-auto max-w-md p-5">
  <h1 class="mb-4 text-xl font-bold">관리자 로그인</h1>
  {#if form?.message}<p class="mb-3 text-sm text-red-600">{form.message}</p>{/if}
  <form method="POST" class="grid gap-3">
    <label>로그인 아이디 <input class="w-full" name="loginId" required /></label>
    <label>비밀번호 <input class="w-full" name="password" type="password" required /></label>
    <button class="rounded bg-blue-600 px-3 py-2 text-white">로그인</button>
  </form>
</section>
