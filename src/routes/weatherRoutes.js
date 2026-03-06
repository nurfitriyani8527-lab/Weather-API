const express = require('express')
const router = express.Router();
//const validationMiddleware = require("../middleware/validationMiddleware")
const { getWeather } = require("../controllers/weatherController")

console.log("✅ ROUTES INITIALIZED");

router.get('/', (req,res,next) => {
    console.log("🔵 Route /weather di-hit!");
    getWeather(req, res);
})

module.exports = router



