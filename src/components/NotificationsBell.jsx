import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Inbox, MessageSquare, CheckCircle2, CheckCheck } from 'lucide-react'

const initialNotifications = [
  {
    id: 1,
    title: 'طلب ربط جديد',
    desc: 'ولي أمر يوسف أرسل طلب متابعة جديد',
    time: 'منذ ساعة',
    icon: Inbox,
    tone: 'bg-amber-50 text-amber-600',
    to: '/requests',
    unread: true,
  },
  {
    id: 2,
    title: 'إنجاز جديد لسلمى',
    desc: 'أكملت تمرين ركن الهدوء بنجاح',
    time: 'اليوم 11:30 ص',
    icon: CheckCircle2,
    tone: 'bg-emerald-50 text-emerald-600',
    to: '/children/2',
    unread: true,
  },
  {
    id: 3,
    title: 'رسالة من ولي أمر محمد',
    desc: 'تم الاطلاع على توصيات الأسبوع',
    time: 'أمس',
    icon: MessageSquare,
    tone: 'bg-soft text-primary',
    to: '/messages',
    unread: false,
  },
]

export default function NotificationsBell() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const [items, setItems] = useState(initialNotifications)
  const menuRef = useRef(null)

  const unreadCount = items.filter((n) => n.unread).length

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const markAllRead = () => {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })))
  }

  const handleItemClick = (item) => {
    setItems((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, unread: false } : n))
    )
    setOpen(false)
    if (item.to) navigate(item.to)
  }

  return (
    <div ref={menuRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="التنبيهات"
        className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-slate-200 hover:border-blue-300 flex items-center justify-center text-slate-600 hover:text-primary shadow-sm transition-colors cursor-pointer"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
            {unreadCount}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="fixed left-4 right-4 top-28 sm:top-auto sm:right-auto sm:left-0 sm:absolute mt-2 sm:w-80 bg-white border border-slate-100 rounded-2xl shadow-xl z-40 overflow-hidden"           >
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm text-slate-800">التنبيهات</span>
                {unreadCount > 0 && (
                  <span className="text-[11px] font-semibold bg-soft text-primary px-2 py-0.5 rounded-full">
                    {unreadCount} جديد
                  </span>
                )}
              </div>

              {unreadCount > 0 && (
                <button
                  type="button"
                  onClick={markAllRead}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                >
                  <CheckCheck className="w-3.5 h-3.5" />
                  <span>قراءة الكل</span>
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
              {items.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleItemClick(item)}
                    className={`w-full p-3.5 flex items-start gap-3 text-right transition-colors cursor-pointer ${
                      item.unread ? 'bg-soft/40 hover:bg-soft/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${item.tone}`}>
                      <Icon className="w-4 h-4" />
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-800 truncate">
                          {item.title}
                        </span>
                        {item.unread && (
                          <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                      <span className="text-[10px] text-slate-400 mt-1 block">
                        {item.time}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}