import { getModel } from "../config/llmmodels.js";
export const chatAgent = async(state)=>{
    const llm = await getModel("chat")
    const prompt = "you are AgeNova AI assistant."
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