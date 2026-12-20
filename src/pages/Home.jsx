import { useNavigate } from 'react-router-dom'
import { Inbox, Users, TrendingUp, MessageSquare, ArrowLeft, Clock, CheckCircle2 } from 'lucide-react'
import { card, cardHover } from '../components/ui'
import { kids, recentActivities, specialistProfile } from '../data/mockData'
import { KidsGrid } from './Kids'
import NotificationsBell from '../components/NotificationsBell'

export default function Home({ requests, unreadMessages = 0 }) {
  const navigate = useNavigate()
  const avgProgress = Math.round(kids.reduce((sum, k) => sum + k.progress, 0) / kids.length)
  const today = new Date().toLocaleDateString('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })

  const stats = [
    {
      label: 'طلبات جديدة',
      value: requests.length,
      hint: requests.length > 0 ? 'في انتظار المراجعة' : 'لا توجد طلبات معلّقة',
      icon: Inbox,
      tone: 'bg-amber-50 text-amber-600',
      to: '/requests',
    },
    {
      label: 'أطفال مسجلون',
      value: kids.length,
      hint: 'مساران عمريان نشطان',
      icon: Users,
      tone: 'bg-soft text-primary',
      to: '/children',
    },
    {
      label: 'متوسط الإنجاز',
      value: `${avgProgress}%`,
      hint: 'خلال هذا الأسبوع',
      icon: TrendingUp,
      tone: 'bg-emerald-50 text-emerald-600',
      to: '/children',
    },
    {
      label: 'رسائل المتابعة',
      value: unreadMessages,
      hint: unreadMessages > 0 ? 'رسائل غير مقروءة' : 'تمت قراءة كل الرسائل',
      icon: MessageSquare,
      tone: 'bg-violet-50 text-violet-600',
      to: '/messages',
    },
  ]

  return (
    <div className="space-y-8">
      <header className="flex items-center justify-between gap-2 sm:gap-4">
  <div className="min-w-0">
    <p className="text-[11px] sm:text-xs text-slate-500 mb-0.5 sm:mb-1">{today}</p>
    <h1 className="text-lg sm:text-2xl lg:text-3xl font-bold text-slate-800 truncate">
      أهلًا، {specialistProfile.name}
    </h1>
  </div>

  <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
    <NotificationsBell />
    <button
      onClick={() => navigate('/requests')}
      className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-primary text-white text-xs sm:text-sm font-semibold px-3 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-sm hover:opacity-95 transition-all whitespace-nowrap cursor-pointer"
    >
      <span>مراجعة الطلبات</span>
      <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
    </button>
  </div>
</header>

      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(({ label, value, hint, icon: Icon, tone, to }) => (
          <button
            key={label}
            onClick={() => navigate(to)}
            className={`${cardHover} p-5 text-start flex flex-col gap-3 cursor-pointer`}
          >
            <div className="flex items-center justify-between">
              <span className={`w-10 h-10 rounded-xl flex items-center justify-center ${tone}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="text-2xl font-bold text-slate-800">{value}</span>
            </div>
            <div>
              <div className="text-sm font-bold text-slate-700">{label}</div>
              <div className="text-xs text-slate-400 mt-0.5">{hint}</div>
            </div>
          </button>
        ))}
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-bold text-slate-800">الأطفال المسجلون</h2>
          <button
            onClick={() => navigate('/children')}
            className="text-xs font-semibold text-primary hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>عرض الكل</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
        <KidsGrid />
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className={`${card} p-5`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-bold text-slate-800">أحدث طلبات الربط</h2>
            <button
              onClick={() => navigate('/requests')}
              className="text-xs font-semibold text-primary hover:underline cursor-pointer"
            >
              الكل
            </button>
          </div>
          {requests.length === 0 ? (
            <p className="text-xs text-slate-400 py-6 text-center">لا توجد طلبات جديدة حاليًا.</p>
          ) : (
            <div className="space-y-3">
              {requests.slice(0, 3).map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100"
                >
                  <div>
                    <div className="text-sm font-bold text-slate-800">{r.parent}</div>
                    <div className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{r.time} • الفئة {r.age}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => navigate(`/requests/${r.id}`)}
                    className="text-xs font-semibold bg-white border border-slate-200 text-primary px-3.5 py-2 rounded-full hover:bg-soft transition-colors whitespace-nowrap cursor-pointer"
                  >
                    التفاصيل
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={`${card} p-5`}>
          <h2 className="text-sm font-bold text-slate-800 mb-4">آخر النشاطات</h2>
          <div className="space-y-3">
            {recentActivities.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-sm font-semibold text-slate-700">{item.text}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{item.time}</div>
                  </div>
                </div>
                <span className={`text-[11px] font-semibold px-2.5 py-1 rounded-full whitespace-nowrap ${item.tone}`}>
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}