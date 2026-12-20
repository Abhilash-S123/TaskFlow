import express from 'express'
import { authourize } from '../middlewares/authourize.js'
import auth from '../middlewares/auth.js'
import { getDashboard, getProjectProgress } from '../controllers/dashboardController.js'

const dashboardRouter = express.Router()

dashboardRouter.get('/project/:id',auth, getProjectProgress)
dashboardRouter.get('/',auth, getDashboard)


export default dashboardRouter