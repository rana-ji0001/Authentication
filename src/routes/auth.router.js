const express = require('express');

const authController = require("../controller/auth.controller");


const router = express.Router();


//{"Post" api will be after app.js prefix "/api/auth/register"}
router.post("/register", authController.registerUser) //authController.registerUser this logic comes from that file 



module.exports = router