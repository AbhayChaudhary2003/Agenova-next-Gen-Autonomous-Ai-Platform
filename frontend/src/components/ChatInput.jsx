import { Code2, FileText, Globe, ImageIcon, MessageSquare, Mic, Paperclip, Presentation, Send, Zap } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import sendMessage from '../features/sendMessage'
import { setMessages } from '../redux/messageSlice'
import { createConversation } from '../features/createConversation'
import { addConversation, setConvTitle, setSelectedConversation } from '../redux/conversationSlice'
import { updateConversation } from '../features/updateConversation'

const ChatInput = () => {
  const [value, setValue] = useState('')

  const [selectedAgent, setSelectedAgent] = useState('auto')
  const [isSending, setIsSending] = useState(false)
  const [sendError, setSendError] = useState('')
  const dispatch = useDispatch()
  const { selectedConversation } = useSelector((state) => state.conversation)
  const { messages } = useSelector((state) => state.message)

  const handleSendMessage = async () => {
    const prompt = value.trim()
    if (!prompt || isSending) {
      return
    }

    setSendError('')
    setIsSending(true)
    try {
      let conversation = selectedConversation
      if (!conversation?._id) {
        conversation = await createConversation()
        if (!conversation?._id) {
          throw new Error('The create conversation response did not include an ID.')
        }
        dispatch(setSelectedConversation(conversation))
        dispatch(addConversation(conversation))
      }

      const conversationId = conversation._id
      if (conversation.title === 'New Chat' || !conversation.title) {
        await updateConversation({ id: conversationId, title: prompt })
        dispatch(setConvTitle({ conversationId, title: prompt }))
      }

      const response = await sendMessage({ prompt, conversationId, agent: selectedAgent })
      const answer = typeof response === 'string' ? response : response?.answer
      if (typeof answer !== 'string' || !answer.trim()) {
        throw new Error('The send message response was empty.')
      }

      dispatch(setMessages([
        ...messages,
        { role: 'user', content: prompt },
        { role: 'assistant', content: answer },
      ]))
      setValue('')
    } catch (error) {
      console.error('Error sending message:', error.response?.data ?? error)
      setSendError("Couldn't send message. Please try again.")
    } finally {
      setIsSending(false)
    }
  }

  const agents = [
    {
      id: 'auto',
      icon: Zap,
      label: 'Auto',
    },
    {
      id: 'chat',
      icon: MessageSquare,
      label: 'Chat',
    },
    {
      id: 'coding',
      icon: Code2,
      label: 'Coding',
    },
    {
      id: 'pdf',
      icon: FileText,
      label: 'PDF',
    },
    {
      id: 'ppt',
      icon: Presentation,
      label: 'PPT',
    },
    {
      id: 'image',
      icon: ImageIcon,
      label: 'Image',
    },
    {
      id: 'search',
      icon: Globe,
      label: 'Search',
    },
  ]

  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex flex-col gap-2 bg-white/[0.03] border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>
        {sendError && (
          <p role='alert' className='text-xs text-red-400'>
            {sendError}
          </p>
        )}

        <div className='flex w-[80%] gap-2 pr-2 flex-wrap'>
          {agents.map((agent) => {
            const isActive = selectedAgent === agent.id
            const Icon = agent.icon
            return (
              <button
              key={agent.id}
              type='button'
              aria-pressed={isActive}
              onClick={() => setSelectedAgent(agent.id)}
              className={`
                flex-shrink-0
                cursor-pointer
                inline-flex
                gap-1.5
                px-3
                py-2
                rounded-full
                text-xs
                font-medium
                border
                transition-all
                ${
                  isActive
                  ? 'bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]'
                  : 'bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]'
                }
              `}>
                <Icon size={14} className={isActive ? 'text-white' : 'text-slate-500'} />
                {agent.label}
              </button>
            )
          })}

        </div>
        <textarea
          placeholder='Ask Anything...'
          onChange={(event) => setValue(event.target.value)}
          value={value}
          disabled={isSending}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              handleSendMessage()
            }
          }}
          className='w-full bg-transparent outline-none resize-none text-[14px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50'
          rows={3}
        />
        <div className='flex items-center justify-between'>
          <div className='flex items-center gap-1'>
            <button type='button' className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
              <Paperclip size={16} />
            </button>
            <button type='button' className='flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer'>
              <Mic size={16} />
            </button>
          </div>
          <button
            type='button'
            disabled={!value.trim() || isSending}
            onClick={handleSendMessage}
            className='flex items-center justify-center w-8 h-8 rounded-lg border-none cursor-pointer transition-all duration-150 bg-linear-to-br from-indigo-500 to-violet-700 hover:opacity-90 text-white disabled:cursor-not-allowed disabled:opacity-50'
          >
            <Send size={15} />
        </button>
        </div>
      </div>
    </div>
  )
}

export default ChatInput
