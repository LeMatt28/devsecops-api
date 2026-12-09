const express = require('express');
const router = express.Router();
const { authentificationMiddleware } = require('../../Middleware/Middleware');


// route profile avec middleware avant 
router.get("/profile", authentificationMiddleware, (req, res) => {
    res.json({ message: 'Accès autorisé', user: req.user });
});

module.exports = router;