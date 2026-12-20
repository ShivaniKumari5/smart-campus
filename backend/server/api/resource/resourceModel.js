const mongoose = require('mongoose');
const resourceSchema= mongoose.Schema({
    name:{type:String,default:""},
    type:{type:String, default:"classroom/lab/equipment"},
    location:{type:String,default:""},
    capacity:{type:Number,default:0},
    totalQuantity:{type:Number,default:0},
    availableQuantity:{type:Number,default:0},
    availabilityStatus:{type:String,default:"available"},
    description:{type:String,default:""},
    status:{type:String,default:"active"},
    createdAt:{type:Date,default:Date.now()},
    updatedAt:{type:Date,default:Date.now()},
    isDeleted:{type:Boolean,default:false},
})

const resourceModel =
  mongoose.models.resources || mongoose.model("resources", resourceSchema);

module.exports = resourceModel;