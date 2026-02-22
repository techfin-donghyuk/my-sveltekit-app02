<script lang="ts">
  let { data } = $props();
</script>

<section class="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
  <article class="card p-4"><h2 class="text-sm">승인대기</h2><p class="text-2xl font-bold">{data.stats.pendingMembers}</p></article>
  <article class="card p-4"><h2 class="text-sm">온라인 멤버</h2><p class="text-2xl font-bold">{data.stats.onlineMembers}</p></article>
  <article class="card p-4"><h2 class="text-sm">게시판</h2><p class="text-2xl font-bold">{data.stats.boards}</p></article>
  <article class="card p-4"><h2 class="text-sm">게시글</h2><p class="text-2xl font-bold">{data.stats.posts}</p></article>
  <article class="card p-4"><h2 class="text-sm">이미지</h2><p class="text-2xl font-bold">{data.stats.images}</p></article>
</section>
