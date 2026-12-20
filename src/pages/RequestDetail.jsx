import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Clock, RotateCcw, TrendingUp, Star, Plus, AlertCircle } from 'lucide-react'
import { card } from '../components/ui'
import { kids, sectionDetails } from '../data/mockData'

const fallbackDetail = (name) => ({
  subtitle: `تفاصيل أداء الطفل داخل قسم ${name}`,
  summary: { completed: '3 / 4', avgTime: '3 د 00 ث', failedAttempts: 1, accuracy: '80%' },
  items: [
    { id: 1, name: `نشاط تمهيدي في ${name}`, status: 'مكتمل', time: '2 د 40 ث', fails: 0, stars: 3 },
    { id: 2, name: `تطبيق عملي في ${name}`, status: 'مكتمل', time: '3 د 15 ث', fails: 1, stars: 2 },
    { id: 3, name: `تحدي متقدّم في ${name}`, status: 'قيد التقدّم', time: '1 د 50 ث', fails: 0, stars: 0 },
  ],
})

export default function SectionDetail() {
  const { id, sectionName } = useParams()
  const navigate = useNavigate()
  const decodedName = decodeURIComponent(sectionName || '')
  const kid = kids.find((k) => k.id === Number(id))

  const rawDetail = sectionDetails[decodedName]
  const detail = rawDetail?.items
    ? rawDetail
    : rawDetail?.[kid?.track || '7–10 سنوات'] || fallbackDetail(decodedName)

  const kpis = [
    { label: 'الأنشطة المكتملة', value: detail.summary.completed, icon: CheckCircle2, tone: 'bg-emerald-50 text-emerald-600', ltr: true },
    { label: 'متوسط الوقت', value: detail.summary.avgTime, icon: Clock, tone: 'bg-soft text-primary' },
    { label: 'المحاولات غير الناجحة', value: detail.summary.failedAttempts, icon: RotateCcw, tone: 'bg-rose-50 text-rose-600' },
    { label: 'نسبة الدقة', value: detail.summary.accuracy, icon: TrendingUp, tone: 'bg-violet-50 text-violet-600' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/children/${id}`)}
            className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl sm:text-2xl font-bold text-slate-800">{decodedName}</h1>
              {kid && (
                <span className="text-xs font-semibold bg-soft text-primary px-3 py-1 rounded-full">
                  {kid.name} • {kid.track}
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1">{detail.subtitle}</p>
          </div>
        </div>

        <button
          onClick={() => navigate(`/children/${id}/notes`)}
          className="inline-flex items-center gap-2 bg-primary text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>إضافة ملاحظة</span>
        </button>
      </header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {kpis.map(({ label, value, icon: Icon, tone, ltr }) => (
          <div key={label} className={`${card} p-4 flex flex-col gap-3`}>
            <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${tone}`}>
              <Icon className="w-5 h-5" />
            </span>
            <div>
              <div dir={ltr ? 'ltr' : undefined} className={`text-lg sm:text-xl font-bold text-slate-800 ${ltr ? 'text-right' : ''}`}>
                {value}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">{label}</div>
            </div>
          </div>
        ))}
      </section>

      <section className={`${card} overflow-hidden`}>
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800">تفاصيل الأنشطة</h2>
          <span className="text-xs text-slate-400">{detail.items.length} أنشطة</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-sm text-right">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">النشاط</th>
                <th className="px-4 py-3 font-semibold">الحالة</th>
                <th className="px-4 py-3 font-semibold">الوقت المستغرق</th>
                <th className="px-4 py-3 font-semibold">المحاولات الفاشلة</th>
                <th className="px-4 py-3 font-semibold">النجوم</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {detail.items.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{item.name}</td>
                  <td className="px-4 py-3.5">
                    {item.status === 'مكتمل' ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        مكتمل
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-amber-50 text-amber-700 px-2.5 py-1 rounded-full">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {item.status}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">{item.time}</td>
                  <td className="px-4 py-3.5">
                    <span className={`font-semibold ${item.fails > 0 ? 'text-rose-600' : 'text-emerald-600'}`}>
                      {item.fails === 0 ? 'بدون أخطاء' : `${item.fails} ${item.fails === 1 ? 'مرة' : 'مرات'}`}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {[1, 2, 3].map((n) => (
                        <Star
                          key={n}
                          className={`w-4 h-4 ${n <= item.stars ? 'fill-amber-400' : 'text-slate-200'}`}
                        />
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </motion.div>
  )
}