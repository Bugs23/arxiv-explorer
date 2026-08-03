import mongoose from "mongoose";

const paperSchema = new mongoose.Schema({
  _id: { type: String },
  affiliation: [String],
  subject_labels: [String],
  created: { type: Date, required: true },
});

paperSchema.index({ subject_labels: 1 });
paperSchema.index({ created: 1 });

const Paper = mongoose.model("Paper", paperSchema);

export default Paper;
