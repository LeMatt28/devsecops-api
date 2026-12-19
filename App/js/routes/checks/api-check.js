const express = require('express');
const router = express.Router();


// Route check API
router.get('/health', (req, res) => {
  res.send('Hello, World!');
});


module.exports = router;