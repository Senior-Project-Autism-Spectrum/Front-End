import { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
} from 'recharts'
import {
  ArrowRight,
  Star,
  Activity,
  Smile,
  Plus,
  CalendarDays,
  ChevronDown,
  Check,
} from 'lucide-react'
import { card } from '../components/ui'
import { kids, achievements, sectionProgressByTrack } from '../data/mockData'

const weekDays = ['كل الأسبوع', 'السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة']
const dayOffsets = {
  'كل الأسبوع': 0,
  السبت: -15,
  الأحد: 5,
  الإثنين: -10,
  الثلاثاء: 12,
  الأربعاء: -5,
  الخميس: 8,
  الجمعة: -20,
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div dir="rtl" className="bg-white border border-slate-100 shadow-md rounded-xl px-3 py-2 text-xs text-right">
      <div className="font-bold text-slate-800">{label}</div>
      <div className="text-primary font-semibold mt-0.5">نسبة الإنجاز: {payload[0].value}%</div>
      <div className="text-[10px] text-slate-400 mt-0.5">اضغط لعرض التفاصيل</div>
    </div>
  )
}

export default function Progress() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [tab, setTab] = useState('w')
  const [selectedDay, setSelectedDay] = useState('كل الأسبوع')
  const [dayMenuOpen, setDayMenuOpen] = useState(false)
  const [zoomingBar, setZoomingBar] = useState(null)
  const dayMenuRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dayMenuRef.current && !dayMenuRef.current.contains(e.target)) {
        setDayMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const kid = kids.find((k) => k.id === Number(id))
  const track = kid?.track || '7–10 سنوات'
  const trackData = sectionProgressByTrack[track] || sectionProgressByTrack['7–10 سنوات']

  const baseData = tab === 'w' ? trackData.weekly : trackData.monthly
  const chartData =
    tab === 'w' && selectedDay !== 'كل الأسبوع'
      ? baseData.map((item, idx) => {
          const shift = dayOffsets[selectedDay] + ((idx % 2 === 0 ? 1 : -1) * 5)
          return { ...item, value: Math.max(10, Math.min(100, item.value + shift)) }
        })
      : baseData

  const maxValue = Math.max(...chartData.map((d) => d.value))

  const handleBarClick = (entry) => {
    if (!entry?.name) return
    setZoomingBar(entry.name)
    setTimeout(() => {
      navigate(`/children/${id}/section/${encodeURIComponent(entry.name)}`)
    }, 280)
  }

  const stats = [
    { label: 'نشاط مكتمل', value: tab === 'w' ? (selectedDay === 'كل الأسبوع' ? 12 : 3) : 42, icon: Activity, tone: 'bg-soft text-primary' },
    { label: 'نجمة', value: tab === 'w' ? (selectedDay === 'كل الأسبوع' ? 18 : 5) : 65, icon: Star, tone: 'bg-amber-50 text-amber-600' },
    { label: 'المشاعر', value: kid?.mood || 'سعيد', icon: Smile, tone: 'bg-emerald-50 text-emerald-600' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="space-y-6"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/children')}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            {kid ? `تقدم ${kid.name}` : 'تقدم الطفل'}
          </h1>
          {kid && (
            <p className="text-xs text-slate-500 mt-0.5">
              {kid.age} • المسار: {kid.track}
            </p>
          )}
        </div>
      </div>

      {/* أزرار الأسبوع / الشهر + قائمة الأيام + زري التوصية والملاحظة */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex bg-soft rounded-full p-1 text-sm font-semibold w-full sm:w-60">
            {[
              ['w', 'الأسبوع'],
              ['m', 'الشهر'],
            ].map(([k, l]) => (
              <button
                key={k}
                onClick={() => {
                  setTab(k)
                  if (k === 'm') setDayMenuOpen(false)
                }}
                className={`flex-1 py-2 rounded-full transition-all cursor-pointer ${
                  tab === k ? 'bg-primary text-white shadow-sm' : 'text-primary'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <AnimatePresence>
            {tab === 'w' && (
              <motion.div
                ref={dayMenuRef}
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="relative w-full sm:w-48"
              >
                <button
                  type="button"
                  onClick={() => setDayMenuOpen((prev) => !prev)}
                  className="w-full flex items-center justify-between gap-2 bg-white border border-slate-200 hover:border-blue-300 rounded-full px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <CalendarDays className="w-4 h-4 text-primary shrink-0" />
                    <span>{selectedDay}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${
                      dayMenuOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {dayMenuOpen && (
                    <motion.ul
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.16, ease: 'easeOut' }}
                      className="absolute right-0 left-0 mt-2 bg-white border border-slate-100 rounded-2xl shadow-lg py-1.5 z-30 overflow-hidden"
                    >
                      {weekDays.map((day) => {
                        const isSelected = selectedDay === day
                        return (
                          <li key={day}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedDay(day)
                                setDayMenuOpen(false)
                              }}
                              className={`w-full flex items-center justify-between px-4 py-2.5 text-sm text-right transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-soft text-primary font-bold'
                                  : 'text-slate-700 hover:bg-slate-50 font-medium'
                              }`}
                            >
                              <span>{day}</span>
                              {isSelected && <Check className="w-4 h-4 text-primary shrink-0" />}
                            </button>
                          </li>
                        )
                      })}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            onClick={() => navigate(`/children/${id}/recs`)}
            className="flex-1 sm:flex-none bg-soft text-primary border border-blue-200 text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-full hover:bg-blue-100 transition-colors cursor-pointer text-center"
          >
            إرسال توصية لولي الأمر
          </button>

          <button
            onClick={() => navigate(`/children/${id}/notes`)}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-primary text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>إضافة ملاحظة</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className={`${card} p-4 flex items-center gap-3`}>
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tone}`}>
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <div className="font-bold text-lg text-slate-800 leading-tight">{value}</div>
              <div className="text-xs text-slate-500">{label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className={`${card} p-4 sm:p-5`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h3 className="font-bold text-sm text-slate-800">نسبة إنجاز الأقسام (%)</h3>
          <span className="text-xs text-slate-400">
            مسار {track} • {tab === 'w' ? selectedDay : 'شهري'} • اضغط على أي عمود للتفاصيل
          </span>
        </div>

        <div className="w-full overflow-x-auto" dir="ltr">
          <div className="h-72 min-w-[480px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -18, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  interval={0}
                  tick={{ fill: '#475569', fontSize: 11 }}
                />
                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                <Bar
                  dataKey="value"
                  radius={[8, 8, 0, 0]}
                  maxBarSize={44}
                  className="cursor-pointer"
                  onClick={(data) => handleBarClick(data?.payload)}
                >
                  {chartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={
                        zoomingBar === entry.name
                          ? '#1d4ed8'
                          : entry.value === maxValue
                            ? '#3b82f6'
                            : '#bfdbfe'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className={`${card} p-4 sm:p-5`}>
        <h3 className="font-bold text-sm text-slate-800 mb-3">الإنجازات</h3>
        <div className="divide-y divide-slate-50">
          {achievements.map(([t, s]) => (
            <div key={t} className="flex justify-between items-center text-sm py-3 gap-2">
              <span className="text-slate-700">{t}</span>
              <span className="bg-amber-50 text-amber-700 text-xs font-semibold rounded-full px-3 py-1 shrink-0">
                {s}
              </span>
            </div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {zoomingBar && (
          <motion.div
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 0.95, scale: 1.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-soft/90 backdrop-blur-sm flex items-center justify-center pointer-events-none"
          >
            <div className="text-primary font-bold text-2xl">{zoomingBar}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}