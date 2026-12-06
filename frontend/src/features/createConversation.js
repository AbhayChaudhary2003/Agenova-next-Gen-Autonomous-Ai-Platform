import api from "../../utils/axios.js"
export const createConversation = async () => {
    const { data } = await api.post("/api/chat/create-conversation")
    return data
}