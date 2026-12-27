import { graph } from "../graph/graph.js";
import axios from "axios";
import { addMessage, getMemory } from "../config/memory.js";
export const agent = async(req,res)=>{
    try{
        const {prompt, conversationId, agent: requestedAgent = "auto"}=req.body
        const validAgents = ["auto", "chat", "coding", "pdf", "ppt", "image", "search"]
        if (typeof prompt !== "string" || !prompt.trim() || !conversationId) {
            return res.status(400).json({message:"A prompt and conversation ID are required"})
        }
        if (typeof requestedAgent !== "string" || !validAgents.includes(requestedAgent)) {
            return res.status(400).json({message:"The requested agent is not supported"})
        }
        const userId = req.headers["x-user-id"]
        await getMemory(conversationId, userId)
        const chatServiceUrl = process.env.CHAT_SERVICE_URL || "http://localhost:8002"
        const headers = {"x-user-id":userId}
        await axios.post(`${chatServiceUrl}/save-message`,{
            conversationId,role:"user",content:prompt.trim()
        }, {headers})
        await addMessage(conversationId, "user", prompt.trim())
        const result = await graph.invoke({
            prompt:prompt.trim(),conversationId,userId,agent:requestedAgent
        })
        const response = result.aiResponse
        if (typeof response !== "string" || !response.trim()) {
            throw new Error("The agent did not produce a response")
        }
        await axios.post(`${chatServiceUrl}/save-message`,{
            conversationId,role:"assistant",content:response
        }, {headers})
        await addMessage(conversationId, "assistant", response)
        return res.status(200).json({
            answer:result.aiResponse,
            images:result.images
        })

    }catch(error){
        console.error("Agent request failed:", error instanceof Error ? error.stack : error)
        return res.status(500).json({message:"Agent request failed"})

    }
}