import { useState } from 'react'
import { toast } from 'sonner'
import ConfirmModal from './ConfirmModal'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Home, Inbox, Users, MessageSquare, Settings, LogOut } from 'lucide-react'
import { navItems, specialistProfile } from '../data/mockData'

const iconMap = {
  home: Home,
  requests: Inbox,
  children: Users,
  messages: MessageSquare,
  profile: Settings,
}

export default function Layout({ requestsCount = 0, unreadMessages = 0 }) {
  const { pathname } = useLocation()
  const [logoutOpen, setLogoutOpen] = useState(false)

  const wide =
    ['/', '/requests', '/children', '/messages'].includes(pathname) ||
    /^\/children\/\d+$/.test(pathname) ||
    /^\/children\/\d+\/section\//.test(pathname)

  const handleLogout = () => {
    setLogoutOpen(false)
    toast.warning('سيتم تفعيل تسجيل الخروج وتوجيهك لصفحة تسجيل الدخول بعد ربط المشروع.')
    // TODO: عند ربط الدنيا ببعضها، استبدل السطر اللي فوق بـ:
    // navigate('/login')
  }

  return (
    <div className="min-h-screen lg:flex bg-bg">
      {/* Sidebar للديسكتوب */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white py-5 pr-5 pl-0 sticky top-0 h-screen">
        <div className="flex items-center gap-2.5 px-2 pl-5 mb-8">
          <div className="w-9 h-9 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-lg shadow-sm">
            ت
          </div>
          <div>
            <div className="text-xl font-bold text-primary leading-tight">تواصُل</div>
            <div className="text-[11px] text-slate-400">لوحة الأخصائي</div>
          </div>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          {navItems.map(({ to, label, icon }) => {
            const Icon = iconMap[icon]
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `relative flex items-center justify-between py-3 pr-4 pl-6 text-sm transition-colors ${
                    isActive
                      ? "bg-bg text-primary font-bold rounded-r-full before:content-[''] before:absolute before:left-0 before:-top-5 before:w-5 before:h-5 before:rounded-bl-[20px] before:shadow-[-8px_8px_0_0_#f4f6f9] before:pointer-events-none after:content-[''] after:absolute after:left-0 after:-bottom-5 after:w-5 after:h-5 after:rounded-tl-[20px] after:shadow-[-8px_-8px_0_0_#f4f6f9] after:pointer-events-none"
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-800 rounded-r-full'
                  }`
                }
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-[18px] h-[18px]" />
                  <span>{label}</span>
                </span>
                {icon === 'requests' && requestsCount > 0 && (
                  <span className="min-w-5 h-5 px-1.5 rounded-full bg-amber-100 text-amber-700 text-[11px] font-bold flex items-center justify-center">
                    {requestsCount}
                  </span>
                )}
                {icon === 'messages' && unreadMessages > 0 && (
                  <span className="min-w-5 h-5 px-1.5 rounded-full bg-primary text-white text-[11px] font-bold flex items-center justify-center">
                    {unreadMessages}
                  </span>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="pt-4 mt-4 ml-5 border-t border-slate-100">
          <div className="flex items-center gap-3 px-2 mb-3">
            <div className="w-9 h-9 rounded-full bg-soft text-primary font-bold text-xs flex items-center justify-center shrink-0">
              {specialistProfile.initials}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-slate-800 truncate">{specialistProfile.name}</div>
              <div className="text-[11px] text-slate-400 truncate">{specialistProfile.role}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setLogoutOpen(true)}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:bg-rose-50 hover:text-rose-600 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </aside>

      {/* المحتوى الرئيسي */}
      <main className="relative flex-1 w-full min-h-screen flex flex-col">
        {/* هيدر الموبايل والتابلت */}
        <header className="lg:hidden sticky top-0 z-20 bg-white/95 backdrop-blur-sm border-b border-slate-100 px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center font-bold text-base">
              ت
            </div>
            <div>
              <div className="text-base font-bold text-primary leading-tight">تواصُل</div>
              <div className="text-[10px] text-slate-400">لوحة الأخصائي</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLogoutOpen(true)}
              aria-label="تسجيل الخروج"
              className="w-8 h-8 rounded-full text-slate-500 hover:bg-rose-50 hover:text-rose-600 flex items-center justify-center transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
            <div className="w-8 h-8 rounded-full bg-soft text-primary font-bold text-xs flex items-center justify-center">
              {specialistProfile.initials}
            </div>
          </div>
        </header>

        <div className="px-4 sm:px-6 pt-6 pb-28 lg:px-10 lg:pt-10 lg:pb-10 flex-1 flex flex-col">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className={`flex-1 w-full mx-auto ${wide ? 'lg:max-w-6xl' : 'lg:max-w-2xl'}`}
          >
            <Outlet />
          </motion.div>
        </div>

        {/* شريط التنقل السفلي للموبايل والتابلت */}
        <nav className="lg:hidden fixed bottom-3 inset-x-3 sm:inset-x-6 max-w-lg mx-auto bg-white/95 backdrop-blur-sm border border-slate-100 shadow-lg rounded-2xl flex justify-around py-2 px-1.5 z-30">
          {navItems.map(({ to, label, icon }) => {
            const Icon = iconMap[icon]
            return (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `relative flex flex-col items-center gap-1 px-2.5 py-1.5 rounded-xl text-[10px] sm:text-[11px] transition-colors ${
                    isActive ? 'text-primary font-bold bg-soft/70' : 'text-slate-500'
                  }`
                }
              >
                <Icon className="w-[18px] h-[18px]" />
                <span>{label}</span>
                {icon === 'requests' && requestsCount > 0 && (
                  <span className="w-2 h-2 rounded-full bg-amber-500 absolute top-1 left-2" />
                )}
                {icon === 'messages' && unreadMessages > 0 && (
                  <span className="w-2 h-2 rounded-full bg-primary absolute top-1 left-2" />
                )}
              </NavLink>
            )
          })}
        </nav>
      </main>

      <ConfirmModal
        open={logoutOpen}
        title="تسجيل الخروج"
        description="هل أنت متأكد من رغبتك في تسجيل الخروج من لوحة الأخصائي؟"
        confirmLabel="نعم، تسجيل الخروج"
        cancelLabel="إلغاء"
        onConfirm={handleLogout}
        onCancel={() => setLogoutOpen(false)}
      />
    </div>
  )
}