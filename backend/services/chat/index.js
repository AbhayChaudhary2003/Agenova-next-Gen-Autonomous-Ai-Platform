
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/chat.routes.js"

dotenv.config()

await connectDB()

const app = express()
const port = process.env.PORT || 8002

app.use(express.json())
app.use("/",router)


app.listen(port, () => {
  console.log(`Chat Service running on port ${port}`)
})