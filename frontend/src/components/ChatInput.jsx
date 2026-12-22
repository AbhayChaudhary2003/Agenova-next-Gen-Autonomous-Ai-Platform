import { Paperclip } from 'lucide-react'
import { Mic, Send } from 'lucide-react'
import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import sendMessage from '../features/sendMessage'
import { setMessages } from '../redux/messageSlice'

const ChatInput = () => {
  const [value, setValue] = useState('')
  const [sendError, setSendError] = useState('')
  const dispatch = useDispatch()
  const { selectedConversation } = useSelector((state) => state.conversation)
  const { messages } = useSelector((state) => state.message)

  const handleSendMessage = async () => {
    const prompt = value.trim()
    const conversationId = selectedConversation?._id

    if (!prompt || !conversationId) {
      return
    }

    setSendError('')
    const data = await sendMessage({ prompt, conversationId })

    if (typeof data !== 'string' || !data.trim()) {
      setSendError("Couldn't send message. Please try again.")
      return
    }

    dispatch(setMessages([
      ...messages,
      { role: 'user', content: prompt },
      { role: 'assistant', content: data },
    ]))
    setValue('')
  }

  return (
    <div className='w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]'>
      <div className='flex flex-col gap-2 bg-white/[0.03] border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3'>
        {sendError && (
          <p role='alert' className='text-xs text-red-400'>
            {sendError}
          </p>
        )}
        <textarea
          placeholder='Ask Anything...'
          onChange={(event) => setValue(event.target.value)}
          value={value}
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
            disabled={!value.trim()}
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
