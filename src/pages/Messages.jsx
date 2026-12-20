import { useState, useRef, useEffect } from 'react'
import { Send, Search, ArrowRight, Sparkles, Puzzle, FileText, CheckCheck } from 'lucide-react'
import { card } from '../components/ui'
import { quickTemplates } from '../data/mockData'

const templateIcons = {
  praise: Sparkles,
  activity: Puzzle,
  note: FileText,
}

export default function Messages({ conversations, onSendMessage, onMarkRead }) {
  const [activeId, setActiveId] = useState(conversations[0]?.id ?? null)
  const [mobileShowChat, setMobileShowChat] = useState(false)
  const [search, setSearch] = useState('')
  const [text, setText] = useState('')
  const [selectedType, setSelectedType] = useState('text')
  const endRef = useRef(null)

  const filtered = conversations.filter(
    (c) => c.parent.includes(search.trim()) || c.kidName.includes(search.trim()),
  )
  const active = conversations.find((c) => c.id === activeId) || conversations[0]

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [active?.messages.length, activeId])

  const openChat = (conv) => {
    setActiveId(conv.id)
    setMobileShowChat(true)
    setSelectedType('text')
    setText('')
    if (conv.unread > 0) onMarkRead(conv.id)
  }

  const applyTemplate = (tpl) => {
    if (!active) return
    setSelectedType(tpl.key)
    setText(tpl.getText(active.kidName))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim() || !active) return
    onSendMessage(active.id, {
      sender: 'specialist',
      type: selectedType,
      text: text.trim(),
    })
    setText('')
    setSelectedType('text')
  }

  const getTemplate = (type) => quickTemplates.find((t) => t.key === type)

  return (
    <div className="space-y-4 w-full min-w-0">
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-800">رسائل المتابعة</h1>
        <p className="text-xs text-slate-500 mt-1">
          تواصل مباشر مع أولياء الأمور مع قوالب جاهزة لإرسال الإشادات والتوصيات.
        </p>
      </div>

      <div className={`${card} w-full min-w-0 overflow-hidden grid grid-cols-1 lg:grid-cols-[310px_1fr] h-[calc(100dvh-230px)] lg:h-[calc(100vh-170px)] min-h-[460px]`}>
        {/* قائمة المحادثات */}
        <aside
          className={`w-full min-w-0 lg:border-l border-slate-100 flex flex-col bg-white min-h-0 ${
            mobileShowChat ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="p-3.5 border-b border-slate-100">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث باسم الطفل أو ولي الأمر..."
                className="w-full bg-slate-50 border border-slate-100 rounded-xl pr-9 pl-3 py-2 text-xs outline-none focus:border-blue-300"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
            {filtered.map((conv) => {
              const lastMsg = conv.messages[conv.messages.length - 1]
              const isSelected = active?.id === conv.id
              return (
                <button
                  key={conv.id}
                  onClick={() => openChat(conv)}
                  className={`w-full p-4 flex items-start gap-3 text-start transition-colors cursor-pointer overflow-hidden ${
                    isSelected ? 'bg-soft' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-10 h-10 rounded-full flex items-center justify-center font-bold shrink-0 ${conv.c}`}>
                    {conv.kidName[0]}
                  </span>
                  <div className="flex-1 min-w-0 overflow-hidden">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-800 truncate">{conv.parent}</span>
                      <span className="text-[11px] text-slate-400 shrink-0">{conv.lastTime}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-1">
                      <p className="text-xs text-slate-500 truncate min-w-0 flex-1">{lastMsg?.text || 'ابدأ المحادثة'}</p>
                      {conv.unread > 0 && (
                        <span className="min-w-5 h-5 px-1.5 rounded-full bg-primary text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                          {conv.unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </aside>

        {/* مساحة المحادثة */}
        <section className={`w-full min-w-0 flex flex-col bg-slate-50/60 min-h-0 ${mobileShowChat ? 'flex' : 'hidden lg:flex'}`}>
          {active ? (
            <>
              <header className="px-4 py-3.5 bg-white border-b border-slate-100 flex items-center gap-3 shrink-0">
                <button
                  onClick={() => setMobileShowChat(false)}
                  className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
                <span className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 ${active.c}`}>
                  {active.kidName[0]}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-slate-800 truncate">{active.parent}</div>
                  <div className="text-[11px] text-slate-500 truncate">متابعة الطفل: {active.kidName}</div>
                </div>
              </header>

              <div className="flex-1 overflow-y-auto p-4 lg:p-6 flex flex-col gap-3">
                {active.messages.map((m) => {
                  const isMe = m.sender === 'specialist'
                  const tpl = getTemplate(m.type)

                  if (tpl) {
                    const Icon = templateIcons[tpl.key]
                    return (
                      <div
                        key={m.id}
                        className={`max-w-[90%] sm:max-w-[75%] lg:max-w-[70%] rounded-2xl border p-4 shadow-sm ${
                          isMe ? 'self-start' : 'self-end'
                        } ${tpl.tone}`}
                      >
                        <div className="flex items-center justify-between gap-3 mb-2">
                          <span className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-full ${tpl.pillTone}`}>
                            <Icon className="w-3.5 h-3.5" />
                            <span>{tpl.badge}</span>
                          </span>
                          <span className="text-[10px] opacity-70">{m.time}</span>
                        </div>
                        <p className="text-sm leading-relaxed">{m.text}</p>
                        {isMe && (
                          <div className="flex items-center gap-1 text-[10px] opacity-70 mt-2">
                            <CheckCheck className="w-3.5 h-3.5" />
                            <span>تم الإرسال لولي الأمر</span>
                          </div>
                        )}
                      </div>
                    )
                  }

                  return (
                    <div
                      key={m.id}
                      className={`max-w-[85%] sm:max-w-[70%] lg:max-w-[65%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                        isMe
                          ? 'self-start bg-primary text-white rounded-tr-sm'
                          : 'self-end bg-white border border-slate-100 text-slate-800 rounded-tl-sm'
                      }`}
                    >
                      <p>{m.text}</p>
                      <span className={`block text-[10px] mt-1 ${isMe ? 'text-white/75' : 'text-slate-400'}`}>
                        {m.time}
                      </span>
                    </div>
                  )
                })}
                <div ref={endRef} />
              </div>

              <div className="bg-white border-t border-slate-100 p-3 lg:p-4 space-y-2.5 shrink-0">
                <div className="flex flex-wrap gap-2">
                  {quickTemplates.map((tpl) => {
                    const Icon = templateIcons[tpl.key]
                    const activeTpl = selectedType === tpl.key
                    return (
                      <button
                        key={tpl.key}
                        type="button"
                        onClick={() => applyTemplate(tpl)}
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all cursor-pointer ${
                          activeTpl
                            ? `${tpl.pillTone} border-current`
                            : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{tpl.label}</span>
                      </button>
                    )
                  })}
                  {selectedType !== 'text' && (
                    <button
                      type="button"
                      onClick={() => setSelectedType('text')}
                      className="text-[11px] text-slate-400 hover:text-slate-600 px-2 cursor-pointer"
                    >
                      إلغاء القالب
                    </button>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="flex items-center gap-2 min-w-0">
                  <input
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder={
                      selectedType === 'text'
                        ? 'اكتب رسالة لولي الأمر...'
                        : 'عدّل الرسالة واضغط إرسال...'
                    }
                    className="flex-1 min-w-0 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-sm outline-none focus:border-blue-300"
                  />
                  <button
                    type="submit"
                    className="w-11 h-11 rounded-full bg-primary text-white flex items-center justify-center shrink-0 hover:opacity-95 transition-opacity cursor-pointer"
                    aria-label="إرسال"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-sm text-slate-400">
              اختر محادثة للبدء
            </div>
          )}
        </section>
      </div>
    </div>
  )
}