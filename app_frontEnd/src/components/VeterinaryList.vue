<template>
  <h1>通院履歴</h1>
  <div class="mt-3 mb-3">
    <a class="text pr-5" style="font-size: 20px;">{{ pet.name }}の通院履歴</a>
    <router-link to="/veterinaryConfirm" v-on:click="$store.commit('updatePetId', pet.id)" class="btn btn-primary ml-5">+通院履歴登録</router-link>
  </div>
  <div v-if="countVeterinary == 0"><p>通院履歴はありません</p></div>
  <div v-else class="d-flex justify-content-center">
    <table class="table custom-table custom-borders w-800px">
      <thead>
        <tr class="custom-header custom-borders">
          <th class="w-200px">通院日</th>
          <th class="w-200px">病院名</th>
          <th class="w-400px">備考</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="veterinary in veterinaryList">
          <td class="w-200px">{{ veterinary.visitedFormat }}</td>
          <td class="w-200px">{{ veterinary.veterinaryName }}</td>
          <td class="w-400px">{{ veterinary.note }}</td>
        </tr>
      </tbody>
    </table>
  </div>
  <div v-if="countVeterinary > 0" class="mt-2 mb-3">
    <button v-on:click="deleteVeterinaryList" class="btn btn-secondary">通院履歴一括削除</button>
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

const getVeterinary = async(id) => {
  const res = await axios.post(apiUrl + '/getVeterinary', {petId: id})
  return res.data
}

const getCountVeterinary = async(id) => {
  const res = await axios.post(apiUrl + '/getCountVeterinary', {petId: id})
  return res.data[0]
}

const deleteVeterinary = async(id) => {
  await axios.post(apiUrl + '/deleteVeterinary', {petId: id})
}

export default {
  name: 'VeterinaryList',
  data() {
    return {
      pet: {
        id: 0,
        name: ''
      },
      veterinaryList: [],
      countVeterinary: 0
    }
  },
  methods: {
    // ペットの通院履歴を削除する
    async deleteVeterinaryList(){
      var res = confirm("本当に通院履歴を削除してよいですか？")
      if(res == false){
        // キャンセルボタンを押された場合、処理終了
        return
      }
      
      // ペットの通院履歴を削除し、画面を更新する
      await deleteVeterinary(this.pet.id)
      await getCountVeterinary(this.pet.id).then(data => {
        this.countVeterinary = data.countVeterinary
      })
      await getVeterinary(this.pet.id).then(data => {
        this.veterinaryList = data
      })
    }
  },
  async mounted() {
    // ペットのidと名前を取得する
    await getPet(this.$store.state.petId).then(data => {
      this.pet.id = data.id
      this.pet.name = data.name
    })
    // 通院履歴の件数を取得する
    await getCountVeterinary(this.pet.id).then(data => {
      this.countVeterinary = data.countVeterinary
    })
    // 通院履歴一覧を取得する
    await getVeterinary(this.pet.id).then(data => {
      this.veterinaryList = data
    }) 
  }
}
</script>

<style>
.w-800px {
  width: 1000px !important;
}

.w-400px {
  width: 400px !important;
}

.w-200px {
  width: 200px !important;
}

/* ボタンの色をオレンジにする */
.btn-primary {
  background-color: #fd7e14 !important;
  border-color: #fd7e14 !important; 
}

/* テーブルの罫線を薄い黄緑にする */
.cutom-table tr{
  border-top: 1px solid #5aff19 !important;
  border-bottom: 1px solid #5aff19 !important;
}

/* ヘッダーを緑背景＋黒文字に */
.custom-header {
  background-color: #3CB371 !important;
  color: black !important;
  border-top: 1px solid #5aff19 !important;
  border-bottom: 1px solid #5aff19 !important;
  border-left: none !important;
  border-right: none !important;
}

/* セルすべての罫線を黄緑色に（横線も縦線も） */
.custom-borders th,
.custom-borders td {
  border-top: 1px solid #5aff19 !important;
  border-bottom: 1px solid #5aff19 !important;
  border-left: none;
  border-right: none;
}

/* 表頭の灰色の罫線を消す */
.table thead th {
    vertical-align: bottom;
    border-bottom: none;
}
</style>