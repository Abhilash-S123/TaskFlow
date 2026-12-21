import express from 'express'
import { addProject, getProjectById, updateProjectById, deleteProjectById, getProjects } from '../controllers/projectController.js'
import { authourize } from '../middlewares/authourize.js'
import auth from '../middlewares/auth.js'

const projectRouter = express.Router()

projectRouter.post('/',auth, authourize('admin'), addProject)
projectRouter.get('/',auth, getProjects)
projectRouter.get('/:id',auth, getProjectById)
projectRouter.put('/add/:id',auth, authourize('admin'), updateProjectById)
projectRouter.delete('/delete/:id',auth, authourize('admin'), deleteProjectById)

export default projectRouter