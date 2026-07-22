require('dotenv').config();
const app=require('./src/app')
const Connecttodb=require('./src/config/databasse');
const redisClient = require('./src/config/redis');
const generateInterviewReport = require('./src/services/ai.services');

async function InitializeConnection(){
    try{
        await Promise.all([Connecttodb(),redisClient.connect()])
        console.log('Connected to db');
        app.listen(3000,()=>{
            console.log('Server Listening on port 3000');
    })
}catch(err){
    console.log("error: "+err);
}
}
InitializeConnection();
