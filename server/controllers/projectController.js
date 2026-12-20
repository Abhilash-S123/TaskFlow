import Project from "../models/projectModel.js";

const addProject = async (req, res, next) => {
  try {
    const { name, description, members, startDate, endDate } = req.body;
    if (!name || !description || !owner || !members || !startDate || !endDate) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }
    const projectOwner = req.user_id;
    const project = await Project.create({
      name,
      description,
      owner: projectOwner,
      members,
      startDate,
      endDate,
    });
    res.status(201).json({ status: true, project });
  } catch (error) {
    next(error);
  }
};

const getProject = async (req, res, next) => {
   try {
    const projects = await Project.find({ $or: [
                { owner: req.user._id },
                { members: req.user._id }
            ]})

        if (!projects) {
      const error = new Error("Project not found");
      error.statusCode = 404;
      throw error;
       res.status(200).json({ status: true, projects });
    }
   } catch (error) {
     next(error)
   }
}

const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate("owner")
      .populate("member");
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

export { addProject, getProjectById, updateProjectById, deleteProjectById };
