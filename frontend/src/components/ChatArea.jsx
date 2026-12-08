import React from 'react'
import Nav from './Nav'
import ChatInput from './ChatInput'
import ChatMessages from './MessageList'

const ChatArea = () => {
  return (
    <div className='flex-1 flex flex-col'>
      <Nav />
      <ChatMessages />
      <ChatInput />
    </div>
  )
}




export default ChatArea
