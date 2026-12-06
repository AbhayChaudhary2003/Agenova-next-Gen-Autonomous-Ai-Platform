import express from "express"
import { createConversation, getConversations, getMessage, saveMessage, updateConversations } from "../controllers/chat.controller.js"

const router = express.Router()

router.post("/create-conversation",createConversation)
router.get("/get-conversation",getConversations)
router.post("/save-message",saveMessage)
router.post("/update-conversation",updateConversations)
router.get("/get-message/:conversationId", getMessage)

export default router
