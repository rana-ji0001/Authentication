const userModel = require("../models/post.model");
const jwt = require("jsonwebtoken");




async function registerUser(req,res) {
    const { username, email, password } = req.body;

    const isUserAlreadyExist = await userModel.findOne({
        email
    });
    if (isUserAlreadyExist){
        return res.status(400).json({
            message:"User Already Exists",
        })
    }
    const user = await userModel.create({
        username, email, password
    });
    const token = jwt.sign({
        id: user._id,
    },process.env.JWT_SECRET);
    res.cookie("token",token)

    res.status(201).json({
        message: "user created successfully",
        user
    });    
}


module.exports = {registerUser};