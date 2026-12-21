import Project from "../models/projectModel.js"
import Task from "../models/taskModel.js"

const getDashboard = async (req, res, next) => {
  
    
    try {
        const projects = await Project.find({
            $or:[
                {owner: req.user._id},
                {members: req.user._id}
            ]
        })

        const projectIds = projects.map((project) => project._id)

        const tasksCount = await Task.countDocuments({
            assignee: {$in: projectIds}
        })

        const pendingCount = await Task.countDocuments({
            assignee: {$in: projectIds},
            status: 'Pending'
        })

        const completedCount = await Task.countDocuments({
            assignee: {$in: projectIds},
            status: 'Completed'
        })

        const inProgressCount = await Task.countDocuments({
            assignee: {$in: projectIds},
            status: 'In-progress'
        })
        const count = {
            tasksCount,
            pendingCount,
            completedCount,
            inProgressCount,
            totalProject: projects.length
        }
        res.status(200).json({status: true, count})
    } catch (error) {
        next(error)
    }
}


const getProjectProgress = async (req, res, next) => {
    try {
        // Check whether user has access to this project
        const project = await Project.findOne({
            _id: req.params.id,
            $or: [
                { owner: req.user._id },
                { members: req.user._id }
            ]
        });

        if (!project) {
            const error = new Error("Project not found");
            error.statusCode = 404;
            throw error;
        }

      
        const totalTasks = await Task.countDocuments({
            project: req.params.id
        });

        const completedTasks = await Task.countDocuments({
            project: req.params.id,
            status: "Completed"
        });

        // Calculate progress
        const progress = totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100);

        res.status(200).json({
            status: true,
            progress: {
                totalTasks,
                completedTasks,
                percentage: progress
            }
        });

    } catch (error) {
        next(error);
    }
};

export { getDashboard, getProjectProgress };
