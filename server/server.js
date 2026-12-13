import app from './app.js'
import 'dotenv/config'
import connectDB from './configs/db.js'

const PORT = process.env.PORT || 5000


const startServer = async () => {
  try {
    await connectDB()
    app.listen(PORT ,() => {
    console.log(`server running on ${PORT}`);   
})
  } catch (error) {
    console.log(error.message);    
  }   
}  

startServer()  