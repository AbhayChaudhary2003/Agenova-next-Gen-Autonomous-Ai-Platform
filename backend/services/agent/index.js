
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"

dotenv.config()

await connectDB()

const app = express()
const port = process.env.PORT || 8003

app.use(express.json())



app.listen(port, () => {
  console.log(`agent Service running on port ${port}`)
})