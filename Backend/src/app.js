const express=require('express');
const app=express();
const authRouter=require('./routes/auth')
const cookieparser=require('cookie-parser')
const cors=require('cors');
const interviewRouter = require('./routes/interview.routes');
app.use(cors({
    origin:'http://localhost:5173',
    credentials:true,
}))
app.use(express.json());
app.use(cookieparser())
app.use('/api/auth',authRouter)
app.use('/api/interview',interviewRouter)

module.exports=app;