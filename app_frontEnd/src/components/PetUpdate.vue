<template>
  <h1>ペット情報編集</h1>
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
    <button v-on:click="updatePetFunc" class="btn btn-primary btn-lg mb-3 w-20">更新</button>
  </div>
  <router-link to="/" class="text-dark">トップに戻る</router-link>
</template>

<script>
import axios from 'axios'

// hostとポート部分を定義し、APIのURLの先頭部分を作成する
const host = 'localhost'
const port = '3001'
const apiUrl = 'http://' + host + ':' + port + '/api'

const getPet = async(id) => {
  const res = await axios.post(apiUrl + '/getPet', {id: id})
  return res.data[0]
}

const updatePet = async(pet) => {
  await axios.post(apiUrl + '/updatePet',
    {
      id: pet.id,
      name: pet.name,
      birthday: pet.birthday,
      kind: pet.kind
    })
}

export default {
  name: 'PetUpdate',
  data() {
    return {
      notNameFlg: false,
      pet: {
        id: 0,
        name: '',
        birthday: '',
        kind: ''
      }
    }
  },
  methods: {
    async updatePetFunc() {
      if(this.pet.name == ''){
        // ペットの名前が空文字の場合、notNameFlgをtrueにして、処理を終了する
        this.notNameFlg = true
        return
      }

      this.notNameFlg = false
      // ペットのデータを更新
      await updatePet(this.pet)
      // ペット一覧へ遷移する
      this.$router.push('/petsList')
    }
  },
  async mounted() {
    await getPet(this.$store.state.petId).then(data => {
      this.pet.id = data.id
      this.pet.name = data.name
      this.pet.birthday = data.birthdayFormat
      this.pet.kind = data.kind
    })
  }
}
</script>

<style>
.w-20 {
  width: 20% !important;
}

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

