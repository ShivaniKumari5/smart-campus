const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const noticeSchema = mongoose.Schema({

    title:{type: String, default: ""},
    content: {type:String,default:""},
    noticeType: {type:String,default:""},
    targetAudience:{type:String,default:"all"},
 
    createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users"
},
    publishDate:{type:Date,default:Date.now()},
    expiryDate:{type:Date,default:""},
    status:{type:Boolean,default:true},
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:"false"},

})
const noticeModel =
mongoose.models.notice || mongoose.model("notice",noticeSchema);
module.exports= noticeModel;