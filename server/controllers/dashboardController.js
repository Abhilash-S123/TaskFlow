import Project from "../models/projectModel"
import Task from "../models/taskModel"

const getDashboard = async (req, res, next) => {
    try {
        const projects = await Project.find({
            $or:[
                {owner: req.user._id},
                {members: req.user._id}
            ]
        })

        const projectIds = map((project) => project._id)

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
        res.status(200).json({
            tasksCount,
            pendingCount,
            completedCount,
            inProgressCount,
            totalProject: projects.length
        })
    } catch (error) {
        next(error)
    }
}