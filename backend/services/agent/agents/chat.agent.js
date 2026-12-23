import { AIMessage, HumanMessage, SystemMessage } from "@langchain/core/messages";
import { getModel } from "../config/llmmodels.js";
import { getMemory } from "../config/memory.js";
export const chatAgent = async(state)=>{
    const llm = await getModel("chat")
    const history = await getMemory(state.conversationId, state.userId)


    const systemPrompt = "You are AgeNova AI, a helpful AI assistant. Be transparent that live search, file processing, presentation creation, and image analysis tools are not available; never claim to have used them."

    const messages=[
        new SystemMessage(systemPrompt)
    ]

    history.forEach(msg=>{
        if(msg.role === "user"){
            messages.push(new HumanMessage(msg.content))
        }else if(msg.role === "assistant"){
            messages.push(new AIMessage(msg.content))
        }
    })

    const lastMessage = history.at(-1)
    if (lastMessage?.role !== "user" || lastMessage.content !== state.prompt) {
        messages.push(new HumanMessage(state.prompt))
    }

    const response = await llm.invoke(messages)

    return {
        ...state,
        aiResponse:response.content
    }
}