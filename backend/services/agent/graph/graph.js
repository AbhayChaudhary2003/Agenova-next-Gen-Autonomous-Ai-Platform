import {StateGraph} from "@langchain/langgraph"
import {agentState} from "./state.js"
import {router} from "./router.js"
import {chatAgent} from "../agents/chat.agent.js"
import {visionAgent} from "../agents/vision.js"
import {pptAgent} from "../agents/ppt.agent.js"
import {searchAgent} from "../agents/search.agent.js"
import {pdfAgent} from "../agents/pdf.agent.js"
import {codingAgent} from "../agents/coding.agent.js"
const workflow = new StateGraph(agentState)

workflow.addNode("router",router)
workflow.addNode("chat",chatAgent)
workflow.addNode("vision",visionAgent)
workflow.addNode("ppt",pptAgent)
workflow.addNode("search",searchAgent)
workflow.addNode("pdf",pdfAgent)
workflow.addNode("coding",codingAgent)

workflow.addEdge("__start__","router")
workflow.addConditionalEdges("router",(state)=>{
    switch(state.agent){
        case "chat":
            return "chat"
        case "vision":
            return "vision"
        case "ppt":
            return "ppt"
        case "search":
            return "search"
        case "pdf":
            return "pdf"
        case "coding":
            return "coding"
        default:
            return "chat"
    }
},{
    chat:"chat",
    vision:"vision",
    ppt:"ppt",
    search:"search",
    pdf:"pdf",
    coding:"coding",
    
})

workflow.addEdge("search","chat")
workflow.addEdge("chat","__end__")
workflow.addEdge("vision","__end__")
workflow.addEdge("ppt","__end__")
workflow.addEdge("pdf","__end__")
workflow.addEdge("coding","__end__")


const graph = workflow.compile()

export {graph}