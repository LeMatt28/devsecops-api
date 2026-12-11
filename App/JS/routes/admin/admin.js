const express = require("express");
const router = express.Router();
const { authentificationMiddleware, tpasadminturentrepas } = require('../../Middleware/Middleware');

router.get("/admin", authentificationMiddleware, tpasadminturentrepas, function (req, res) {
    res.json({ message: "bienvenue"})
})

module.exports = router;