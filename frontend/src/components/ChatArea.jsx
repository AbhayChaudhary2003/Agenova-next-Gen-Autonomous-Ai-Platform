import { useEffect, useState } from 'react'
import Nav from './Nav'
import ChatInput from './ChatInput'
import MessageList from './MessageList'
import { useSelector, useDispatch } from 'react-redux'
import getMessages from '../features/getMessages.js'
import { setMessages } from '../redux/messageSlice'


const ChatArea = () => {
  const selectedConversationId = useSelector(
    (state) => state.conversation.selectedConversation?._id
  )
  const dispatch = useDispatch()
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    let isCurrent = true
    dispatch(setMessages([]))

    if (!selectedConversationId) {
      return () => {
        isCurrent = false
      }
    }

    const loadMessages = async () => {
      try {
        const data = await getMessages(selectedConversationId)
        if (!Array.isArray(data)) {
          throw new TypeError('The messages response must be an array.')
        }
        
        if (isCurrent) {
          dispatch(setMessages(data))
          setLoadError('')
        }
      } catch (error) {
        console.error('Error fetching messages:', error)
        if (isCurrent) {
          setLoadError("Couldn't load messages. Please try again.")
        }
      }
    }

    loadMessages()
    return () => {
      isCurrent = false
    }
  }, [dispatch, selectedConversationId])

  return (
    <div className='flex-1 flex flex-col'>
      <Nav />
      {loadError && <p role='alert'>{loadError}</p>}
      <MessageList />
      <ChatInput />
    </div>
  )
}




export default ChatArea
