const mongoose=require('mongoose')
// const {Schema}=mongoose
// const userSchema=new Schema({

// })
// const User=mongoose.model('user',userSchema)

async function Connecttodb(){
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connected to db");
    }catch(err){
        console.log(err);
        
    }
}
module.exports=Connecttodb