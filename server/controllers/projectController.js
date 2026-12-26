import Project from "../models/projectModel.js";
import User from "../models/userModel.js";

const addProject = async (req, res, next) => {
  try {
    const { proName, proDes, startDate, endDate } = req.body;
    if (!proName || !proDes) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }
    const projectOwner = req.user._id;
    const project = await Project.create({
      name:proName,
      description: proDes,
      owner: projectOwner,
      members : [],
      startDate,
      endDate,
    });

    await User.findOneAndUpdate({_id : req.user._id}, {role: 'admin'}) 
    res.status(201).json({ status: true, message: 'Project created successfully', project });
     
  } catch (error) {
    next(error);
  }
};

const getProjects = async (req, res, next) => {
  try {
    const projects = await Project.find({
      $or: [{ owner: req.user._id }, { members: req.user._id }],
    }).populate('members')

    // if (projects.length === 0) {
    //   const error = new Error("Projects not found");
    //   error.statusCode = 404;
    //   throw error;
    // }
     res.status(200).json({ status: true, projects });
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner")
      .populate("members");
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404; 
      throw error;
    }
    res.status(200).json({ status: true, project });
  } catch (error) {
    next(error);
  }
};

const updateProjectById = async (req, res, next) => {
  try {
    const { name, description, startDate, endDate } = req.body;
    const project = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user_id },
      { name, description, startDate, endDate },
      { new: true, runValidators: true },
    );
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, project });
  } catch (error) {
    next(error);
  }
};

const deleteProjectById = async (req, res, next) => {
  try {
    const project = await Project.findOneAndDelete({_id: req.params.id, owner: req.user_id});
    if (!project) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, project });
  } catch (error) {
    next(error);
  }
};

export { addProject, getProjects, getProjectById, updateProjectById, deleteProjectById };
