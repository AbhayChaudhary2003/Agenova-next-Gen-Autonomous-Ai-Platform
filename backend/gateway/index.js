
import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
import proxy from "express-http-proxy"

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
app.use(cookieParser())

// Health check
app.get("/health", (req, res) => {
  res.json({ message: "Gateway is working" })
})

// Request logger
app.use((req, res, next) => {
  console.log("Gateway received:", req.method, req.url)
  next()
})

// Auth proxy
app.use("/auth", proxy(process.env.AUTH_SERVICE_URL, {
  proxyReqPathResolver: (req) => {
    console.log("Forwarding:", `/auth${req.url}`)
    return `/auth${req.url}`
  }
}))

app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`)
})

