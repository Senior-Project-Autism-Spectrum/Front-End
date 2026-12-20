import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { Search, Clock, Lock, Check, ArrowLeft, Inbox } from 'lucide-react'
import { card, cardHover } from '../components/ui'

const trackFilters = ['الكل', '4–6 سنوات', '7–10 سنوات']

export default function Requests({ requests, onAction }) {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [trackFilter, setTrackFilter] = useState('الكل')

  const filtered = requests.filter((r) => {
    const matchesSearch =
      r.parent.includes(search.trim()) || r.name.includes(search.trim())
    const matchesTrack = trackFilter === 'الكل' || r.age === trackFilter
    return matchesSearch && matchesTrack
  })

  const handleQuickAccept = (req) => {
    if (!onAction) {
      navigate(`/requests/${req.id}`)
      return
    }
    onAction(req.id)
    toast.success(`تم قبول طلب ${req.parent} بنجاح`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="space-y-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-slate-800">طلبات الربط</h1>
            <span className="text-xs font-bold bg-amber-100 text-amber-700 px-2.5 py-1 rounded-full">
              {requests.length} جديد
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            راجع طلبات أولياء الأمور قبل إظهار باقي بيانات الطفل وبدء المتابعة.
          </p>
        </div>
      </header>

      {/* شريط البحث والفلتر */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم الطفل أو ولي الأمر..."
            className="w-full bg-white border border-slate-200 rounded-full pr-10 pl-4 py-2.5 text-sm outline-none focus:border-blue-300 shadow-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {trackFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setTrackFilter(filter)}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                trackFilter === filter
                  ? 'bg-primary text-white border-primary shadow-sm'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة الطلبات */}
      {filtered.length === 0 ? (
        <div className={`${card} p-12 text-center flex flex-col items-center gap-3`}>
          <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center">
            <Inbox className="w-7 h-7" />
          </div>
          <h3 className="text-base font-bold text-slate-700">
            {requests.length === 0 ? 'لا توجد طلبات ربط جديدة' : 'لا توجد نتائج مطابقة'}
          </h3>
          <p className="text-xs text-slate-400 max-w-xs">
            {requests.length === 0
              ? 'تمت مراجعة جميع الطلبات الحالية. ستظهر هنا أي طلبات جديدة من أولياء الأمور.'
              : 'جرّب تغيير كلمة البحث أو المسار العمري.'}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {filtered.map((r) => (
            <div key={r.id} className={`${cardHover} p-5 flex flex-col gap-4`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-11 h-11 rounded-full bg-soft text-primary font-bold text-base flex items-center justify-center shrink-0">
                    {r.name[0]}
                  </span>
                  <div>
                    <div className="font-bold text-slate-800 text-sm">{r.parent}</div>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{r.time}</span>
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold bg-amber-100 text-amber-700 rounded-full px-3 py-1">
                  جديد
                </span>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="bg-slate-100 text-slate-700 font-semibold px-3 py-1 rounded-full">
                  الطفل: {r.name}
                </span>
                <span className="bg-soft text-primary font-semibold px-3 py-1 rounded-full">
                  المسار: {r.age}
                </span>
              </div>

              <div className="flex items-center gap-2 text-[11px] text-slate-500 bg-slate-50 border border-slate-100 rounded-xl px-3 py-2">
                <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span>باقي بيانات الطفل محجوبة حتى قبول الطلب.</span>
              </div>

              <div className="flex gap-2.5 pt-1">
                <button
                  onClick={() => handleQuickAccept(r)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 bg-primary text-white text-xs font-semibold hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>قبول سريع</span>
                </button>
                <button
                  onClick={() => navigate(`/requests/${r.id}`)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full py-2.5 bg-soft text-primary text-xs font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  <span>عرض التفاصيل</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </motion.div>
  )
}