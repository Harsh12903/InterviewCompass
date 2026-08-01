const User=require('../models/userModel')
const jwt=require('jsonwebtoken')
const bcrypt=require('bcryptjs');
const redisClient = require('../config/redis');

const registerUser=async(req,res)=>{
    const {username,email,password}=req.body;

    if(!username || !email || !password)
        res.status(400).json({
    message:"Please provide username, email and password"
    })
    const userAlreadyExists=await User.findOne({
        $or:[{username},{email}]
    })
    if(userAlreadyExists)
        res.status(400).json({
    message:"Account already exists with this email or username"})
    req.body.password=await bcrypt.hash(password,10);
    const user=await User.create(req.body)
    const token=jwt.sign({id:user._id,username:user.username},process.env.MY_SECRET_KEY,{expiresIn:'1d'})
    res.cookie('token',token)
    res.status(201).json({
        message:'User registered Successfully',
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}

const loginUser=async(req,res)=>{
    // console.log(req.body)
    const {email,password}=req.body
    const user=await User.findOne({email})
    if(!user)
        return res.status(400).json({
    message:'Invalid credentials'})
    const passwordvalid=await bcrypt.compare(password,user.password)
    if(!passwordvalid)
        return res.status(400).json({
    message:'Invalid credentials'})
    const token=jwt.sign({id:user._id,username:user.username},process.env.MY_SECRET_KEY,{expiresIn:'1d'})
    res.cookie('token',token)
    return res.status(200).json({
        message:"User Loggedin Successfully",
        user:{
            id:user._id,
            username:user.username,
            email:user.email
        }
    })
}
const logoutUser=async(req,res)=>{
    const {token}=req.cookies
    const payload=jwt.decode(token)
    await redisClient.set(`token:${token}`,'Blocked')
    await redisClient.expireAt(`token:${token}`,payload.exp)
    res.cookie('token',null,{expires:new Date(Date.now())})
    res.status(200).json({
        message:"User logged out successfully"
    })
}
const getInfo=async(req,res)=>{
    const user=await User.findById(req.user.id)
    res.status(200).json({
        message:'User fetched Successfully',
        user:{
            username:user.username,
            email:user.email,
        }
    })

}

module.exports={registerUser,loginUser,logoutUser,getInfo}