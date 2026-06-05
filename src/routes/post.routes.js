const express = require('express');
const jwt = require('jsonwebtoken');
const userModel = require('../models/post.model');

const router = express.Router();



router.post("/create", async (req,res) => {
    const token = req.cookies.token;


    if(!token){
        return res.status(401).json({
            message:"Unauthorized"
        })
    }
    try{
        const decode = jwt.verify(token,process.env.JWT_SECRET);
        // console.log(decode);
        const user = await userModel.findOne({
            _id: decode.id
        });
        console.log(user);
    }catch(err){
        return res.status(401).json({
            message:"Token Is Invalid"
        })
    }


    res.send("Post Created successfully");
})

module.exports = router;
