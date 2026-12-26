
import { getAuth } from "firebase-admin/auth"
import { app } from "../config/firebase.js"
import User from "../models/user.model.js"
import redis from "../../../shared/redis/redis.js"
import { randomUUID } from "node:crypto"
export const login = async (req, res) => {
  try {
    const { token } = req.body

    if (!token) {
      return res.status(400).json({
        message: "Token is required"
      })
    }

    const auth = getAuth(app)
    let decoded
    try {
      decoded = await auth.verifyIdToken(token)
    } catch (error) {
      console.error("Firebase token verification failed:", error)
      return res.status(401).json({
        message: "Invalid or expired Firebase token"
      })
    }

   // Find or create user
    let user = await User.findOne({
      firebaseId: decoded.uid
    })

    if (!user) {
      user = await User.create({
        firebaseId: decoded.uid,
        name: decoded.name,
        email: decoded.email,
        avatar: decoded.picture
      })
    }

    // Create Firebase session cookie
    const sessionID = randomUUID()
    await redis.set(`session:${sessionID}`, JSON.stringify({
      userID: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar
    }), "EX", 24 * 60 * 60)

    // Set cookie
    res.cookie("session", sessionID, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
      path: "/"
    })

    return res.status(200).json({
      message: "Login successful",
      user
    })

  } catch (error) {
    console.error("Login failed:", error)

    return res.status(500).json({
      message: "Login failed"
    })
  }
}

export const logOut = async(req,res)=>{
  try{
    const sessionID = req.cookies?.session
    if (sessionID) {
      await redis.del(`session:${sessionID}`)
    }
    res.clearCookie("session", { path: "/" })
    return res.status(200).json({message:"logout successfully"})
  }catch(error){
    return res.status(500).json({message:"logout failed"})
  }
}


