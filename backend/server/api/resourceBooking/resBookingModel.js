const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const resBookingSchema = mongoose.Schema({

    resourceId: { type: objectId, ref: "resources", default: null },
    eventId: { type: objectId, ref: "events", default: null },
    userId:{type: objectId, ref: "users", default: null},
    quantity: { type: Number, default: 1 },
    bookingDate:{type: Date, default: ""},
    purpose:{type: String, default: ""},
    startTime: {type:String,default:""},
    endTime: {type:String,default:""},
    bookingStatus:{type:String,default:"pending"},
    returnStatus: { type: String, enum: ["assigned", "returned", "not_returned"], default: "assigned" },
    returnedAt: { type: Date, default: null },
    returnRemarks: { type: String, default: "" },
    approvedBy: { type: String, default: "" },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:false},


})
const resBookingModel =
mongoose.models.resourceBooking || mongoose.model("resourceBooking",resBookingSchema);
module.exports= resBookingModel;