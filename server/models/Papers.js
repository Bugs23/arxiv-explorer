import mongoose from "mongoose";

const paperSchema = new mongoose.Schema({
  _id: { type: String },
  affiliation: [String],
  subject_labels: [String],
  created: { type: Date, required: true },
});

const Paper = mongoose.model("Paper", paperSchema);

export default Paper;
