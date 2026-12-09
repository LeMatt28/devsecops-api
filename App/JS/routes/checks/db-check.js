const express = require('express');
const router = express.Router();
const pool = require('../../Db/db');



// Route check DB
router.get('/db-check', async (req, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json(result.rows[0]);
});


module.exports = router;