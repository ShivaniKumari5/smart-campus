const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const roomSchemma = mongoose.Schema({

    roomNumber: { type: String, default: "" },
    roomName: { type: String, default: "" },
    competitionId:{type:objectId,ref:"competition",default:null},
    resources: { type: [mongoose.Schema.Types.Mixed], default: [] },
    timing: { type: String,default: ""},
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted: { type: Boolean, default: "false" },

}, {
    timestamps: true
})
const roomModel =
    mongoose.models.room || mongoose.model("room", compRegistrationSchema);
module.exports = roomModel;