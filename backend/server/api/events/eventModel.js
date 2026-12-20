const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId;
const eventSchema = mongoose.Schema({
   
title: {type:String,default:""},
description: {type:String,default:""},
eventType:{type:String,default:""},
competitionId: {type: objectId, ref: "competition", default: null},
venue: {type:String,default:""},
eventDate: {type:Date,default:Date.now()},
startTime: {type:String,default:Date.now()},
endTime: {type:String,default:Date.now()},
createdAt: {type:Date,default:Date.now()},
upadteAt:{type:Date,default:Date.now()},
isDeleted:{type:Boolean,default:false},
registrationRequired: {type:Boolean,default:true},
status:{type:Boolean,default:true},
})

const eventModel = 
mongoose.models.events || mongoose.model("events",eventSchema);
module.exports= eventModel;