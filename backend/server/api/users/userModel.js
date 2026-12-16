const mongoose = require('mongoose');
const userSchema = mongoose.Schema({
  name: { type: String, default: "" },
  email: { type: String, default: "" },
  password: { type: String, default: "" },
  address: { type: String, default: "" },
  phone: { type: Number, default: 0 },
  role: {
    type: String,
    enum: ["admin", "faculty", "student"],
    default: "student"
  },
  // userType:{type:String,default:""},
  status: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now() },
  updatedAt: { type: Date, default: Date.now() },
  isDeleted: { type: Boolean, default: false },

  profileImageUrl: { type: String, default: "" }

})

const userModel =
  mongoose.models.users || mongoose.model("users", userSchema);

module.exports = userModel;