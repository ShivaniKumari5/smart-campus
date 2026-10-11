const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const compRegistrationSchema = mongoose.Schema({

    eventId: { type: objectId, ref: "events", default: null },
    competitionId:{type: objectId, ref: "competition", default: null},
    userId:{type: objectId, ref: "users", default: null},
    teamName:{type: String, default: ""},
    registrationDate:{type: Date, default: ""},
    result:{type: String, default: "pending"},
    position:{type:String,default:""},
    status: { type: String, default: "registered" },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:"false"},

})
const compeRegistrationModel =
mongoose.models.compRegistration || mongoose.model("compRegistration",compRegistrationSchema);
module.exports= compeRegistrationModel;