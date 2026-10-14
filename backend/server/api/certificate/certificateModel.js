const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const certificateSchema = mongoose.Schema({
    userId:{type:objectId,ref:"users",default:null},
    title:{type: String, default: ""},
    certificateType: {type:String,default:""},
    eventId:{type:objectId,ref:"events",default:null},
    competitionId:{type:objectId,ref:"competition",default:null},
    certificateNumber: {type:Number,default:""},

    issueDate:{type:Date,default:Date.now()},
    issuedBy:{type:String,default:""},
    certificateUrl:{type:String,default:""},
    status:{type:String,default:"issued"},
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:"false"},



})
const certificateModel =
mongoose.models.certificate || mongoose.model("certificate",compRegistrationSchema);
module.exports= certificateModel;