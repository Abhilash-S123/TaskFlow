import Task from "../models/taskModel.js";

const addTask = async (req, res, next) => {
  try {
    const { title, description, dueDate, assignee, status, priority } = req.body;
    if (!title || !description || !dueDate || ! assignee) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }

    const task = await Task.create({
      title,
      description,
      dueDate,
      owner: req.user._id,
      project: req.params.id,
      assignee,
      status,
      priority
    });
    res.status(201).json({ status: true, message: "Task added successfully", task});
  } catch (error) {
    next(error);
  }
};

const getTasks = async (req, res, next) => {
  try {
    console.log('id', req.params.id);
    
    const tasks = await Task.find({ project: req.params.id }).populate("assignee")
      .populate("owner")
      .populate("project");;
    if (tasks.length === 0) {
      const error = new Error("tasks not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, tasks });
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const task = await Task.findOne({ _id: req.params.id })
      .populate("assignee")
      .populate("owner")
      .populate("project");
    if (!task) {
      const error = new Error("task not found");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, task });
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { title, description, dueDate } = req.body;
    if (!title || !description || !dueDate) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }

    const updatedTask = await Task.findOneAndUpdate(
      { owner: req.user._id, _id: req.params.id },
      { title, description, dueDate },
      { new: true },
    );
    if (!updatedTask) {
      const error = new Error(
        "task not found or you are not allowed to update the task",
      );
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, updatedTask });
  } catch (error) {
    next(error);
  }
};

const updateStatus = async (req, res, next) => {
  console.log('idd', req.params.id);
  
  try {
    
    
    const { status } = req.body;
    console.log('status', status);
    if (!status) {
      const error = new Error("Missing required data");
      error.statusCode = 400;
      throw error;
    }

    const updatedTask = await Task.findOneAndUpdate(
      { _id: req.params.id, assignee: req.user._id },
      { status },
      { new: true },
    );

    if (!updatedTask) {
      const error = new Error("This task not assigned to you");
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, message: "Task updated successfully", updatedTask });
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
     
  try {
    const deleteTask = await Task.findOneAndDelete({
      _id: req.params.id,
      owner: req.user._id,
    });
    if (!deleteTask) {
      const error = new Error(
        "task not found or you are not allowed to delete the task",
      );
      error.statusCode = 404;
      throw error;
    }
    res.status(200).json({ status: true, message: "Task deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export { addTask, getTasks, getTask, updateTask, updateStatus, deleteTask };
