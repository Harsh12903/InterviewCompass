const jwt=require('jsonwebtoken')
const redisClient = require('../config/redis')
const userAuth=async(req,res,next)=>{
    const {token}=req.cookies
    if(!token)
        res.status(400).json({
    message:"Token not available"
})
// checking if its present in redis
    const isExists=await redisClient.exists(`token:${token}`)
    if(isExists)
        res.status(400).json({
    message:"Invalid token blocked"})
    try{
        const decoded=jwt.verify(token,process.env.MY_SECRET_KEY)
        req.user=decoded
        next()
    }catch(err){
        res.status(400).json({
            messsage:"Invalid token"
        })
    }
}
module.exports=userAuth