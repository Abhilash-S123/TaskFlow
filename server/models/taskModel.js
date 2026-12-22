import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {type: String, required: true},
    project: {type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true},
    description: {type: String, required: true},
    assignee: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    owner: {type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    status: {type: String, enum: ['Pending', 'In-progress', 'Completed'], default: 'Completed'},
    priority: {type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium'},
    dueDate: {type: Date, required: true}
}, {timestamps: true});

const Task = mongoose.model("Task", taskSchema);

export default Task;       