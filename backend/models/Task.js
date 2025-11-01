import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  category: { type: String, enum: ["Work", "Personal", "Study", "Other"], default: "Other" },
  deadline: { type: Date },
  isCompleted: { type: Boolean, default: false },
  reminder: { type: Date },
}, { timestamps: true });

const Task = mongoose.model("Task", taskSchema);
export default Task;
