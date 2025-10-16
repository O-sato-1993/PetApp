<template>
  <h1>通院履歴登録</h1>
  <p v-if="visitedDateFlg">日付を入力してください</p>
  <p v-if="visitedDateDupFlg">その日付は既に入力されています</p>
  <div class="d-flex justify-content-center">
    <table class="table custom-table-white w-30">
      <tbody>
        <tr>
          <td class="text-left align-middle">
            <a>名前：</a>
          </td>
          <td class="text-left">
            <a>{{ pet.name }}</a>
          </td>
        </tr>
        <tr>
          <td class="text-left align-middle">
            <a>通院日：</a>
          </td>
          <td class="text-left">
            <input type="date" v-model="veterinaryHistory.visitedDate">
          </td>
        </tr>
        <tr>
          <td class="text-left align-middle">
            <a>病院名：</a>
          </td>
          <td class="text-left">
            <input type="text" maxlength="45" v-model="veterinaryHistory.veterinaryName">
          </td>
        </tr>
        <tr>
          <td class="text-left align-middle">
            <a>備考：</a>
          </td>
          <td class="text-left">
            <textarea maxlength="255" v-model="veterinaryHistory.note" class="w-100"></textarea>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>
    <button v-on:click="confirmVeterinary" class="btn btn-primary btn-lg mb-3 w-20">登録</button>
  </div>
  <router-link to="/" class="text-dark">トップに戻る</router-link>
</template>

<script>
import axios from 'axios'

// hostとポート部分を定義し、APIのURLの先頭部分を作成する
const host = 'localhost'
const port = '3001'
const apiUrl = 'http://' + host + ':' + port + '/api'

// ペットの情報を取得する
const getPet = async(id) => {
  const res = await axios.post(apiUrl + '/getPet', {id: id})
  return res.data[0]
}

// ペットの通院履歴を取得する
const getVeterinary = async(id) => {
  const res = await axios.post(apiUrl + '/getVeterinary', {petId: id})
  return res.data
}

// ペットの通院履歴を新規登録する
const addVeterinary = async(veterinaryHistory) => {
  await axios.post(apiUrl + '/addVeterinary', { 
    petId: veterinaryHistory.petId, 
    visitedDate: veterinaryHistory.visitedDate, 
    veterinaryName: veterinaryHistory.veterinaryName, 
    note: veterinaryHistory.note
  })
}

export default {
  name: 'VeterinaryConfirm',
  data() {
    return {
      pet: {
        id: 0,
        name: ''
      },
      veterinaryHistory: {
        petId: 0,
        visitedDate: '',
        veterinaryName: '',
        note: ''
      },
      veterinaryList: [],
      visitedDateFlg: false,
      visitedDateDupFlg: false
    }
  },
  methods: {
    async confirmVeterinary() {
      // 日付が入っているか確認する。入っていない場合、flgをtrueにして処理終了
      if(this.veterinaryHistory.visitedDate == ''){
        this.visitedDateFlg = true
        return
      }
        
      this.visitedDateFlg = false

      // 入力された日付をyyyy年mm月dd日に変換する
      var visitedDateStringList = this.veterinaryHistory.visitedDate.split('-')
      const visitedDateFormat = visitedDateStringList[0] + '年' 
                              + visitedDateStringList[1] + '月' 
                              + visitedDateStringList[2] + '日'

      // 通院履歴情報を取得する
      await getVeterinary(this.$store.state.petId).then(data => {
        this.veterinaryList = data
      })

      this.visitedDateDupFlg = false
      for(let i = 0; i < this.veterinaryList.length; i++){
        // 通院履歴の日付が重複している場合、visitedDateDupFlgをtrueにして、処理を終了
        if(this.veterinaryList[i].visitedFormat == visitedDateFormat){
          this.visitedDateDupFlg = true
          return
        }
      }

      // 通院履歴を新規登録し、通院履歴一覧へ戻る
      await addVeterinary(this.veterinaryHistory)
      this.$router.push(`/veterinaryList`)
    }
  },
  async mounted() {
    // ペットの情報を取得する
    await getPet(this.$store.state.petId).then(data => {
      this.pet.id = data.id
      this.veterinaryHistory.petId = data.id
      this.pet.name = data.name
    })
  }
}
</script>

<style>
.w-20 {
  width: 20% !important;
}

.w-30 {
  width: 30% !important;
}

.w-100 {
  width: 100% !important;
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
