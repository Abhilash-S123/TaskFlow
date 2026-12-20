import express from "express"
import userRouter from './routes/userRoute.js'
import { errorHandler } from "./middlewares/errorMiddleware.js"
import cors from 'cors'
import projectRouter from "./routes/projectRoute.js"
import memberRouter from "./routes/membersRoute.js"
import taskRouter from "./routes/taskRoute.js"
import dashboardRouter from "./routes/dashboardRoute.js"

const app = express()

app.use(express.json())
app.use(cors({
   origin: "http://localhost:5173"
}))


app.get('/', (req, res) => {
   res.status(200).json({status: true, message: "project connected"})
})  

app.use('/api/user', userRouter)
app.use('/api/projects', projectRouter)
app.use('/api/projects/members', memberRouter)
app.use('/api/projects/members/task', taskRouter)
app.use('/api/dashboard', dashboardRouter)

app.use(errorHandler)


export default app;
