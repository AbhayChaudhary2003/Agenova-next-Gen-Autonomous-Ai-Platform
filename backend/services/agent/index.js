import "dotenv/config"
import express from "express"
import connectDB from "./config/db.js"
import router from "./routes/agent.route.js"

await connectDB()

const app = express()
const port = process.env.PORT || 8003

app.use(express.json())
app.use("/", router)



app.listen(port, () => {
  console.log(`agent Service running on port ${port}`)
})