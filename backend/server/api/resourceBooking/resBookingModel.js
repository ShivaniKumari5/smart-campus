const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const resBookingSchema = mongoose.Schema({

    resourceId: { type: objectId, ref: "resource", default: null },
    userId:{type: objectId, ref: "users", default: null},
    bookingDate:{type: Date, default: ""},
    purpose:{type: String, default: ""},
    startTime: {type:String,default:Date.now()},
    endTime: {type:String,default:Date.now()},
    bookingStatus:{type:String,default:"pending"},
    approvedBy: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:"false"},


})
const resBookingModel =
mongoose.models.resourceBooking || mongoose.model("resourceBooking",compRegistrationSchema);
module.exports= resBookingModel;