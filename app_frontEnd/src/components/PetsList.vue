<template>
  <h1>ペット一覧</h1>
  <div class="d-flex justify-content-center">
    <table class="table custom-table custom-borders custom-striped w-1000px">
      <thead>
        <tr class="custom-header">
          <th class="text-center align-middle w-200px">名前</th>
          <th class="text-center align-middle w-200px">種類</th>
          <th class="text-center align-middle w-100px" >年齢</th>
          <th class="text-center align-middle w-200px">最後の通院日</th>
          <th class="text-center align-middle w-200px">通院履歴</th>
          <th class="text-center align-middle w-200px">編集/削除</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="pet in pets">
          <td class="text-center align-middle w-200px">
            {{ pet.name }}
          </td>
          <td class="text-center align-middle w-200px">
            {{ pet.kind }}
          </td>
          <td class="text-center align-middle w-100px">
            {{ calcAge(pet.birthday) }}
          </td>
          <td class="text-center align-middle w-200px">
            {{ pet.lastVisitedDate }}
          </td>
          <td class="text-center align-middle w-100px">
            <router-link to="/veterinaryList" v-on:click="$store.commit('updatePetId', pet.id)" class="text-dark">表示</router-link>
          </td>
          <td class="text-center align-middle w-200px">
            <router-link to="/petUpdate" v-on:click="$store.commit('updatePetId', pet.id)" class="btn btn-success mx-2">編</router-link>
            <button v-on:click="deletePet(pet.id)" class="btn btn-danger">削除</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div>
    <router-link to="/" class="text-dark">トップに戻る</router-link>
  </div>
</template>

<script>
import axios from 'axios'

// hostとポート部分を定義し、APIのURLの先頭部分を作成する
const host = 'localhost'
const port = '3001'
const apiUrl = 'http://' + host + ':' + port + '/api'

const fetchPets = async () => {
  const res = await axios.get(apiUrl + '/getPetsWithVeterinary')
  return res.data
}

const getCountVeterinary = async(id) => {
  const res = await axios.post(apiUrl + '/getCountVeterinary', {petId: id})
  return res.data[0]
}

const deletePet = async(id) => {
  await axios.post(apiUrl + '/deletePet', {id: id})
}

export default {
  name: 'PetsList',
  data() {
    return {
      pets: {},
      countVeterinary: 0
    }
  },
  methods: {
    // 年齢を計算するメソッド
    calcAge(birthdayString) {
      // 誕生日がnullの場合、戻り値を空文字とする
      if(birthdayString == null){
        return ''
      }
      
      // 誕生日の文字列型を分ける
      let birthdayStringList = birthdayString.split('-')
                
      // 各文字列を数値型にする
      let birthdayList = []
      for(let i = 0;  i < birthdayStringList.length; i++){
        let num = parseInt(birthdayStringList[i])
        birthdayList.push(num)
      }

      // 誕生日
      let birthday = new Date(birthdayList[0], birthdayList[1], birthdayList[2])
                
      // 今日の日付
      let today = new Date()

      //　今年の誕生日
      let thisYearsBirthday = new Date(today.getFullYear(), birthday.getMonth() - 1, birthday.getDate())
                
      // 年齢（暫定）
      let age = today.getFullYear() - birthday.getFullYear()

      if(today < thisYearsBirthday){
        // 今年になって誕生日がまだ来ていない場合
        age--
      }

      return age
    },
    // ペット情報を削除する
    async deletePet(id) {
      let res = confirm("本当にペット情報を削除してよいですか？")
      if(res == false){
        // キャンセルボタンを押された場合、処理終了
        return
      }
      
      // ペット情報に紐づく、通院履歴の件数を数える
      await getCountVeterinary(id).then(data => {
          this.countVeterinary = data.countVeterinary
        })

      if(this.countVeterinary > 0) {
        // 通院履歴が1件以上ある場合、メッセージを表示して、処理を終了する
        window.alert('通院履歴があります。' + '\n' + '先に通院履歴を削除してください。')
        return
      }
        
      // ペット情報を削除する
      await deletePet(id)
      // 削除後のペット一覧を再表示する
      await fetchPets().then(data => {
        this.pets = data
      })
    }
  },
  mounted() {
    // ペット一覧情報を取得する
    fetchPets().then(data => {
      this.pets = data
    })
  }
} 
</script>

<style scoped>
.w-1000px {
  width: 1000px !important;
}

.w-200px {
  width: 200px !important;
}

.w-100px {
  width: 100px !important;
}

/* 偶数行に薄い青背景を適用 */
.custom-striped tbody tr:nth-of-type(even) {
  background-color: #d0e7ff !important;
}

/* 奇数行に白い背景を適用 */
.custom-striped tbody tr:nth-of-type(odd) {
  background-color: #ffffff !important;
}

/* ヘッダーを青背景・黒文字を適用 */
.custom-header {
  background-color: #00BFFF !important;
  color: #000000 !important;
}

/* 外側の枠線を追加する */
.custom-table tr{
  border-left: 1px solid #0d6efd !important;
  border-right: 1px solid #0d6efd !important;
}

/* セルすべての罫線を青色に（横線も縦線も） */
.custom-borders th,
.custom-borders td {
  border-top: 1px solid #0d6efd !important;
  border-bottom: 1px solid #0d6efd !important;
  border-left: none !important;
  border-right: none !important;
}
</style>