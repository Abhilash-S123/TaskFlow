import express from 'express'
import {addTask, getTasks, getTask, updateTask, updateStatus, deleteTask} from '../controllers/taskController.js'
import auth from '../middlewares/auth.js'
import { authourize } from '../middlewares/authourize.js'

const taskRouter = express.Router()

taskRouter.post('/:id/member', auth, authourize('admin'), addTask)
taskRouter.get('/:id/tasks', auth, getTasks)
taskRouter.get('/:id', auth, getTask)
taskRouter.put('/:id', auth, authourize('admin'), updateTask)
taskRouter.patch('/:id', auth, updateStatus)
taskRouter.delete('/:id/', auth, authourize('admin'), deleteTask)

export default taskRouter