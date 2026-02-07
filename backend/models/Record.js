const mongoose = require("mongoose");

const RecordSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  subject: { type: String, required: true },     // DSA / Aptitude / Coding
  topic: { type: String, required: true },
  result: { type: String, required: true },      // Success / Fail
  score: { type: Number, default: 0 },
  difficulty: { type: String },                  // Easy / Medium / Hard
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Record", RecordSchema);