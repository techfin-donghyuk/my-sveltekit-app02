<script lang="ts">
  let { data } = $props();
</script>

<section class="card p-4">
  <h1 class="mb-3 text-xl font-bold">Members</h1>
  <div class="overflow-x-auto">
    <table class="min-w-full text-sm">
      <thead><tr><th>email</th><th>nickname</th><th>approval</th><th>online</th><th></th></tr></thead>
      <tbody>
        {#each data.members as m}
          <tr class="border-t">
            <td>{m.email}</td>
            <td>{m.nickname}</td>
            <td>{m.approvalStatus}</td>
            <td>{data.onlineIds.includes(m.id) ? 'online' : '-'}</td>
            <td>
              <form method="POST" class="inline"><input type="hidden" name="memberId" value={m.id} /><button formaction="?/approve">승인</button></form>
              <form method="POST" class="inline"><input type="hidden" name="memberId" value={m.id} /><button formaction="?/reject">거절</button></form>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
</section>
