import mongoose from "mongoose";

const projectSchema = new mongoose.Schema({
    name: {type: String, required: true},
    project: {type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true},
    description: {type: String, required: true},
    owner: {type:  mongoose.Schema.Types.ObjectId, ref: 'User', required: true},
    members: [{type: mongoose.Schema.Types.ObjectId,  ref: 'User'}],
    startDate: {type: Number},
    endDate: {type: Number}
}, {timestamps: true});

const Project = mongoose.model("Project", projectSchema);

export default Project;        