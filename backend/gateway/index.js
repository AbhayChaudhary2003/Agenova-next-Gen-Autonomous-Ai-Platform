
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import proxy from "express-http-proxy"
import protect from "./middleware/auth.middleware.js"
import getCurrentUser from "./controllers/user.controller.js"
import { proxyWithHeader } from "./utils/proxywithheader.js"
import morgan from "morgan"

dotenv.config()

const app = express()
const PORT = process.env.PORT || 8000

console.log("Frontend URL:", process.env.FRONTEND_URL)
console.log("Auth Service URL:", process.env.AUTH_SERVICE_URL)

app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}))

app.use(express.json())
app.use(morgan("dev"))
app.use(cookieParser())




// Request logger


// Auth proxy
app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    console.log("Forwarding:", `/auth${req.url}`)
    return `/auth${req.url}`
  }
}))
app.get("/api/me",protect,getCurrentUser)
app.use("/api/chat",protect,proxyWithHeader(process.env.CHAT_SERVICE_URL))
app.use("/api/agent",protect,proxyWithHeader(process.env.AGENT_SERVICE_URL))


app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`)
})

