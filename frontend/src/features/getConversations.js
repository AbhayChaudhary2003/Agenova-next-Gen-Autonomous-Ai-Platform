import api from "../../utils/axios.js"
export const getConversations = async () => {
    const { data } = await api.get("/api/chat/get-conversation")
    return data
}