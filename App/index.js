const express = require('express');
const pool = require('./Db/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.send('Hello, World!');
});

app.get('/deb-check', async (req, res) => {
  const result = await pool.query('SELECT NOW()');
  res.json(result.rows[0]);
});

app.post ('/register', async (req, res) => {
  const { email, password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  await pool.query('INSERT INTO users (email, password_hash) VALUES ($1, $2)', [email, hashedPassword]);
  res.send('User registered successfully');
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: "Identifiants invalides" });
    } 

    const token = jwt.sign({ id: user.id, role: user.role}, 
    process.env.JWT_SECRET,  { expiresIn: '1h' }); 
    
    res.json({ token });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});