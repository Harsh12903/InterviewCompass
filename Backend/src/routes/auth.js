const express=require('express');
const { registerUser, loginUser, logoutUser, getInfo } = require('../controllers/auth.controller');
const userAuth = require('../middlewares/auth.middleware');
const authRouter=express.Router()

authRouter.post('/register',registerUser)
authRouter.post('/login',loginUser)
authRouter.get('/logout',logoutUser)
authRouter.get('/get',userAuth,getInfo)

module.exports=authRouter;