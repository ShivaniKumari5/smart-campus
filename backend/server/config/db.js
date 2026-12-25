// const dns = require('dns');
// dns.setServers(['8.8.8.8', '8.8.4.4']);

// const mongoose=require('mongoose');
// require("dotenv").config();


// const mongo=mongoose.connect(process.env.DATABASE_URL,{});
// mongo.then(()=>{
//     console.log("DB connected successfully");
// }).catch((err)=>{
//     console.log(err);
// })
// module.exports=mongo;



const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("DB connected successfully");
    } catch (error) {
        console.error("MongoDB Connection Error:", error);
        throw error;
    }
};

module.exports = connectDB;