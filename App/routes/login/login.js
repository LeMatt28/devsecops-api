const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../../Db/db');



// route login
router.post('/login', async (req, res) => {

  // regarde si email present 
  const { email, password } = req.body;
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  const user = result.rows[0];

  // si aucun user ou password invlaide erreur 
    if (!user || !(await bcrypt.compare(password, user.password_hash))) {
        return res.status(401).json({ error: "Identifiants invalides" });
    } 
    
    //sinon on renvoie son token pour une heure
    const token = jwt.sign({ id: user.id, role: user.role}, 
    process.env.JWT_SECRET,  { expiresIn: '1h' }); 
    res.json({ token });
});


module.exports = router;