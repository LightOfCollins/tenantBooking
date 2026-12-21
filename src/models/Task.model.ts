import mongoose from "mongoose";
const Status = ["todo", "in-progress", "done"];

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    lowercase: true,
  },
  description: {
    type: String,
  },
  status: {
    type: String,
    enum: Status,
    default: "todo",
    required: true,
  },
  dueDate: {
    type: String,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
  },
});

const Task = mongoose.model("Task", taskSchema);

export default Task;
