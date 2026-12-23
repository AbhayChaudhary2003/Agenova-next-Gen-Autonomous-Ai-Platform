import axios from "axios"

export const getMessages = async (conversationId, userId) => {
    const chatServiceUrl = process.env.CHAT_SERVICE_URL || "http://localhost:8002"
    const { data } = await axios.get(
        `${chatServiceUrl}/get-message/${conversationId}`,
        { headers: { "x-user-id": userId } }
    )
    return data
}