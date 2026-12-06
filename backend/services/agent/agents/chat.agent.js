import { getModel } from "../config/llmmodels.js";
export const chatAgent = async(state)=>{
    const llm = await getModel("chat")
    const systemPrompt = "You are AgeNova AI, a helpful AI assistant. Be transparent that live search, file processing, presentation creation, and image analysis tools are not available; never claim to have used them."
    const response = await llm.invoke([
        {
            "role":"system",
            "content":systemPrompt
        },
        {
            "role":"human",
            "content":state.prompt
        }
    ])
    return {
        ...state,
        aiResponse:response.content
    }
}