
import express from "express"
import dotenv from "dotenv"
import connectDB from "./config/db.js"
import router from "./routes/auth.route.js"

dotenv.config()

await connectDB()

const app = express()
const port = process.env.PORT || 8001

app.use(express.json())
app.use("/auth", router)

app.listen(port, () => {
  console.log(`Auth Service running on port ${port}`)
})

