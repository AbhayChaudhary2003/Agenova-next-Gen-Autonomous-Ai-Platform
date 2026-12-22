const MessageBubble = ({ message }) => {
  const isUser = message?.role === 'user'

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'bg-indigo-600 text-white'
            : 'border border-white/[0.07] bg-white/[0.04] text-slate-200'
        }`}
      >
        {message?.content}
      </div>
    </div>
  )
}

export default MessageBubble
