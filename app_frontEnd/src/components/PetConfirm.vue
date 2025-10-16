<template>
  <h1>ペット新規登録</h1>
  <p v-if="notNameFlg">名前を入力してください</p>
  <div class="d-flex justify-content-center">
    <table class="table custom-table-white w-25">
      <tbody>
        <tr>
          <td class="text-left align-middle">
            <a>名前：</a>
          </td>
          <td class="text-left">
            <input type="text" v-model="pet.name">
          </td>
        </tr>
        <tr> 
          <td class="text-left align-middle">
            <a>種類：</a>
          </td>
          <td class="text-left">
            <input type="text" v-model="pet.kind">
          </td>
        </tr>
        <tr>
          <td class="text-left align-middle">
            <a>誕生日：</a>
          </td>
          <td class="text-left">
            <input type="date" v-model="pet.birthday">
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>
    <button v-on:click="confirmPet" class="btn btn-primary btn-lg mb-3 w-20">登録</button>
  </div>
  <router-link to="/" class="text-dark">トップに戻る</router-link>
</template>

<script>
import axios from 'axios'

// hostとポート部分を定義し、APIのURLの先頭部分を作成する
const host = 'localhost'
const port = '3001'
const apiUrl = 'http://api'

// ペットのIDの最大値を取得
const getPetsMaxId = async () => {
  const res = await axios.get('/api/getPetsMaxId')
  return res.data[0]
}

// ペットのデータを挿入
const addPet = async(pet) => {
  await axios.post(apiUrl + '/addPet', {
    id: pet.id,
    name: pet.name,
    birthday: pet.birthday,
    kind: pet.kind
  })
}

export default {
  name: 'PetConfirm',
  data() {
    return {
      notNameFlg: false,
      pet: {
        id: 0,
        name: '',
        birthday: null,
        kind: ''
      }
    }
  },
  methods: {
    // ペットのデータを新規登録する
    async confirmPet(){
      if(this.pet.name == ''){
        // ペットの名前が空文字の場合、notNameFlgをtrueにして、処理を終了する
        this.notNameFlg = true
        return
      }
        
      this.notNameFlg = false
      // ペットIDの最大値を取得し、1加算する（新しいIDの付与）
      await getPetsMaxId().then(data => {
        this.pet.id = data.maxId + 1
      })
      console.log(this.pet.id)
      // ペットのデータを挿入
      await addPet(this.pet)
      // ペット一覧へ遷移する
      this.$router.push('/petsList')
    }
  }
}
</script>

<style>
/* ボタンの色をオレンジにする */
.btn-primary {
  background-color: #fd7e14 !important;
  border-color: #fd7e14 !important;
  
}

/* 表の罫線を白にする */
.custom-table-white td{
  border-left: none !important;
  border-right: none !important;
  border-top: none !important;
  border-bottom: none !important;
}
</style>
