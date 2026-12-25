import Project from "../models/projectModel.js";
import User from "../models/userModel.js";

const addMember = async (req, res, next) => {
  try {
    const { email } = req.body;
    const { id } = req.params;
    if (!email) {
      const error = new Error("Missing email");
      error.statusCode = 400;
      throw error;
    }

    const user = await User.findOne({ email });

    if (!user) {
      const error = new Error("Member is not a registered member");
      error.statusCode = 400;
      throw error;
    }

    if (req.user._id.toString() === user._id.toString()) {
      const error = new Error("Owner cannot be added as member");
      error.statusCode = 400;
      throw error;
    }

    const check = await Project.findOne({ _id: id, members: user._id });

    if (check) {
      const error = new Error("Member already added");
      error.statusCode = 400;
      throw error;
    }

    const members = await Project.findOneAndUpdate(
      { _id: id, owner: req.user._id },
      { $addToSet: { members: user._id } },
      { new: true },
    );
    if (!members) {
      const error = new Error("project not found");
      error.statusCode = 404;
      throw error;
    }
    res
      .status(200)
      .json({ status: true, message: "Member added successfully", userName: user.userName, email: user.email });
  } catch (error) {
    next(error);
  }
};

const getMembers = async (req, res, next) => {
  try {
    const project = await Project.find({ _id: req.parmas.id }).populate(
      "members",
      "name email",
    );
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
    const { id, userId } = req.params;
    if (!userId || !id) {
      const error = new Error("Missing member or project");
      error.statusCode = 400;
      throw error;
    }

    const deleteMember = await Project.findOneAndUpdate(
      { _id: id, owner: req.user._id },
      { $pull: { members: userId } },
    );
    if (!deleteMember) {
      const error = new Error("Member not found in this project");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, message: "Member deleted successfully"});
  } catch (error) {
    next(error);
  }
};

export { addMember, getMembers, deleteMember };
