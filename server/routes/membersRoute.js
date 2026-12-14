import express from 'express'
import { addMember, deleteMember, getMembers } from '../controllers/membersController.js'
import { authourize } from '../middlewares/authourize.js'
import auth from '../middlewares/auth.js'

const memberRouter = express.Router()

memberRouter.post('/',auth, authourize('admin'), addMember)
memberRouter.get('/:id',auth, getMembers)
memberRouter.post('/:id/:userId',auth, authourize('admin'), deleteMember)


export default memberRouter
