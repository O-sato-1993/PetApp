<template>
  <h4 class="text-right pr-5">これはサンプルページです</h4>
  <h1 class="m-5">ペット通院履歴管理システム</h1>
  <router-link to="/petsList" class="btn btn-info btn-lg mx-4">ペット一覧</router-link>
  <router-link to="/petConfirm" class="btn btn-success btn-lg">ペット新規登録</router-link>
</template>
  
<script>
export default {
  name: 'Top',
}
</script>