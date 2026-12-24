const mongoose = require('mongoose');
const objectId = mongoose.Schema.Types.ObjectId

const competitionSchema = mongoose.Schema({

    eventId: { type: objectId, ref: "events", default: null },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    // pending beacuse we don't have any category
    //   category: "",
    venue: { type: String, default: "" },
    competitionDate: { type: Date, default: Date.now() },
    registrationLastDate: { type: Date, default: "" },
    createdBy: { type: String, default: "" },
    // teacher assigned by admin
    facultyId: { type: objectId, ref: "users", default: null },
    status: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now() },
    updatedAt: { type: Date, default: Date.now() },
    isDeleted:{type:Boolean,default:"false"},


})
const competitionModel =
mongoose.models.competition || mongoose.model("competition",competitionSchema);
module.exports= competitionModel;