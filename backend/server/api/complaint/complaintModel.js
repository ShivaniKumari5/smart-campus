const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const complaintSchema = mongoose.Schema({

    userId:{type: objectId, ref: "users", default: null},
    title:{type: String, default: ""},
    category: {type:String,default:"facility/academic/infrastructure/other"},
    description: {type:String,default:""},
    assignedTo:{type:String,default:""},
    complaintStatus: { type: String, default: "submitted" },
    adminRemarks:{type:String,default:""},
    resolutionDetails:{type:String,default:""},
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    resolvedAt:{type:Date,default:""},
    isDeleted:{type:Boolean,default:"false"},

})
const complaintModel =
mongoose.models.complaint || mongoose.model("complaint",compRegistrationSchema);
module.exports= complaintModel;