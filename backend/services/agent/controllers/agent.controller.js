import { graph } from "../graph/graph.js";
import axios from "axios";
export const agent = async(req,res)=>{
    try{
        const {prompt, conversationId}=req.body
        if (typeof prompt !== "string" || !prompt.trim() || !conversationId) {
            return res.status(400).json({message:"A prompt and conversation ID are required"})
        }
        const chatServiceUrl = process.env.CHAT_SERVICE_URL || "http://localhost:8002"
        const headers = {"x-user-id":req.headers["x-user-id"]}
        await axios.post(`${chatServiceUrl}/save-message`,{
            conversationId,role:"user",content:prompt
        }, {headers})
        const result = await graph.invoke({
            prompt,conversationId
        })
        const response = result.aiResponse
        if (typeof response !== "string" || !response.trim()) {
            throw new Error("The agent did not produce a response")
        }
        await axios.post(`${chatServiceUrl}/save-message`,{
            conversationId,role:"assistant",content:response
        }, {headers})
        return res.status(200).json(response) 
    }catch(error){
        return res.status(500).json({message:`agent error ${error}`})

    }
}