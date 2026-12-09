const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const pool = require('../../Db/db');


// Route register
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (email, password_hash) VALUES ($1, $2)', [email, hashedPassword]);
  res.send('User registered successfully');
});

module.exports = router;