const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// MySQL接続
const db = mysql.createConnection({
  host: 'petdb.cfkm00uccb0f.ap-northeast-1.rds.amazonaws.com',
  user: 'admin',
  password: '1d8xvOZqlHFkmD2CgLyu',
  database: 'kenshu_schema'
});

// idからペット情報を取得するAPI
app.post('/api/getPet', (req, res) => {
  const {id} = req.body;
  // 誕生日はDATE_FORMATでフォーマットを修正して、取得
  db.query(`SELECT id, name, DATE_FORMAT(birthday, "%Y-%m-%d") AS birthdayFormat, kind 
            FROM pets 
            WHERE id = ?`, 
            [id], (err, results) => {
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// ペットのidの最大値を取得するAPI
app.get('/api/getPetsMaxId', (req, res) => {
  db.query(`SELECT MAX(id) AS maxId 
            FROM pets`, 
            (err, results) => { 
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// ペットを新規登録するAPI
app.post('/api/addPet', (req, res) => {
  const { id, name, birthday, kind } = req.body;
  db.query(`INSERT INTO pets (id, name, birthday, kind) 
            VALUES (?, ?, ?, ?)`, 
            [id, name, birthday, kind], (err, result) => {
              if (err) return res.status(500).send(err);
              res.send({ success: true, id: result.insertId });
  });
});

// idをキーに、ペットの情報を更新するAPI
app.post('/api/updatePet', (req, res) => {
  const { id, name, birthday, kind } = req.body;
  db.query(`UPDATE pets 
            SET name = ?, birthday = ?, kind = ? 
            WHERE id = ?`, 
    [name, birthday, kind, id], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ success: true, id: result.insertId });
  });
});

// idからペット情報を削除するAPI
app.post('/api/deletePet', (req, res) => {
  const {id} = req.body;
  db.query(`DELETE 
            FROM pets 
            WHERE id = ?`, 
            [id], (err, results) => {
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// petIdからペット通院履歴を取得するAPI
app.post('/api/getVeterinary', (req, res) => {
  const {petId} = req.body;
  // 最終通院日はDATE_FORMATでフォーマットを修正して取得する
  db.query(`SELECT petId, DATE_FORMAT(visitedDate, "%Y年%m月%d日") AS visitedFormat, veterinaryName, note 
            FROM veterinary_history 
            WHERE petId = ?
            ORDER BY visitedDate`, 
            [petId], (err, results) => {
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// petIdからペット通院履歴の件数を取得するAPI
app.post('/api/getCountVeterinary', (req, res) => {
  const {petId} = req.body;
  db.query(`SELECT COUNT(*) AS countVeterinary 
            FROM veterinary_history 
            WHERE petId = ?`, 
            [petId], (err, results) => {
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// ペットの通院履歴を登録するAPI
app.post('/api/addVeterinary', (req, res) => {
  const { petId, visitedDate, veterinaryName, note } = req.body;
  db.query(`INSERT INTO veterinary_history (petId, visitedDate, veterinaryName, note) 
            VALUES (?, ?, ?, ?)`, 
            [petId, visitedDate, veterinaryName, note], (err, result) => {
              if (err) return res.status(500).send(err);
              res.send({ success: true, id: result.insertId });
  });
});

// petIdでペット通院履歴を削除するAPI
app.post('/api/deleteVeterinary', (req, res) => {
  const {petId} = req.body;
  db.query(`DELETE 
            FROM veterinary_history 
            WHERE petId = ?`, 
            [petId], (err, results) => {
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

// idをキーに、ペット一覧を表示するAPI
app.get('/api/getPetsWithVeterinary', (req, res) => {
  // 最新の通院日をフォーマットで変換する
  db.query(`SELECT id, name, birthday, kind, DATE_FORMAT(MAX(visitedDate), "%Y年%m月%d日") AS lastVisitedDate 
            FROM pets
            LEFT JOIN veterinary_history
            ON id = petId
            GROUP BY id
            ORDER BY id`, 
            (err, results) => { 
              if (err) return res.status(500).send(err);
              res.send(results);
  });
});

app.listen(3001, '0.0.0.0', () => console.log('APIサーバー起動：3001'));