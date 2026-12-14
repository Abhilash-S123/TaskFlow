import Project from "../models/projectModel.js";

const addMember = async (req, res, next) => {
  try {
    const { userId } = req.body;
    if (!userId) {
      const error = new Error("Missing member");
      error.statusCode = 400;
      throw error;
    }

    if (req.user._id.toString() === userId) {
      const error = new Error("owner cannot be addded as member");
      error.statusCode = 400;
      throw error;
    }

    const members = await Project.findOneAndUpdate(
      { _id: req.params.id, owner: req.user._id },
      { $addToSet: { members: userId } },
      { new: true },
    )
    if (!members) {
      const error = new Error("project not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true });
  } catch (error) {
    next(error);
  }
};

const getMembers = async (req, res, next) => {
  try {
    const project = await Project.find({ _id: req.parmas.id }).populate('members', "name email")
    if (!project) {
      const error = new Error("project not found");
      error.statusCode = 404;
      throw error;
    }
     res.status(200).json({ status: true, members: project.members });
  } catch (error) {
    next(error);
  }
};

const deleteMember = async (req, res, next) => {
  try {
  } catch (error) {
    next(error);
  }
};
