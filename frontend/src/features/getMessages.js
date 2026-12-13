import api from '../../utils/axios'

const getMessages = async (id) => {
  const { data } = await api.get(`/api/chat/get-message/${id}`)
  console.log(data)
  return data
  
}

export default getMessages
