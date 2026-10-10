const mongoose=require('mongoose');
require("dotenv").config();
// const dbPath = "mongodb://Shivani:Shivani123@ac-b013pag-shard-00-00.otrilmp.mongodb.net:27017,ac-b013pag-shard-00-01.otrilmp.mongodb.net:27017,ac-b013pag-shard-00-02.otrilmp.mongodb.net:27017/StudyGroup?ssl=true&replicaSet=atlas-1ajgsm-shard-0&authSource=admin&appName=Cluster0";

const mongo=mongoose.connect(process.env.DATABASE_URL,{});
mongo.then(()=>{
    console.log("DB connected successfully");
}).catch((err)=>{
    console.log(err);
})


module.exports=mongo;