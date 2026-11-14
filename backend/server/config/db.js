const mongoose=require('mongoose');
require("dotenv").config();


const mongo=mongoose.connect(process.env.DB_URL,{});
mongo.then(()=>{
    console.log("DB connected successfully");
}).catch((err)=>{
    console.log(err);
})
module.exports=mongo;
