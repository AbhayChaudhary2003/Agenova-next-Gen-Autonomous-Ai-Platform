import {getModel} from '../config/llmmodels.js'
export const router = async(state)=>{
    const agentAliases = { image: "vision" }
    const requestedAgent = agentAliases[state.agent] || state.agent
    const supportedAgents = ["chat", "search", "coding", "pdf", "ppt", "vision"]

    if (supportedAgents.includes(requestedAgent)) {
        return {
            ...state,
            agent: requestedAgent,
        }
    }

    const llm = await getModel("router")
    const prompt = `you are an agent router.
Available agents:
- chat
- search
- coding
-pdf
-ppt
-vision
Rules:

chat:
General Conversation,
explanations,
learning,
questions.

search:
current events,
research,
news.

coding:
programming,
debugging,
code generation,
architecture,
build projects.

pdf:
summarize pdfs,
extract information from pdfs.

ppt:
create presentations,
edit presentations.
image:
analyze images,
generate images.

vision:
Generate images,
classify images,

Return ONLY one word:

chat
search
coding
pdf
ppt
vision


User Query:${state.prompt}`

    const response = await llm.invoke(prompt)

    const routedAgent = response.content.trim().toLowerCase()
    return {
        ...state,
        agent: supportedAgents.includes(routedAgent) ? routedAgent : "chat",
    }
}