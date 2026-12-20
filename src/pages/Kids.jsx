import { useNavigate } from 'react-router-dom'
import { ArrowLeft, Smile } from 'lucide-react'
import { cardHover, Title } from '../components/ui'
import { kids } from '../data/mockData'

export function KidsGrid() {
  const navigate = useNavigate()

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {kids.map((k) => (
        <button
          key={k.id}
          onClick={() => navigate(`/children/${k.id}`)}
          className={`${cardHover} w-full p-5 text-start flex flex-col gap-4 group cursor-pointer`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-base shrink-0 ${k.c}`}>
                {k.name[0]}
              </span>
              <div>
                <div className="font-bold text-slate-800 text-sm">{k.name}</div>
                <div className="text-xs text-slate-500 mt-0.5">{k.age}</div>
              </div>
            </div>
            <span className="text-[11px] font-semibold bg-slate-100 text-slate-600 rounded-full px-2.5 py-1 whitespace-nowrap">
              {k.track}
            </span>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-slate-500">التقدّم الأسبوعي</span>
              <span className="font-bold text-slate-700">{k.progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all duration-300"
                style={{ width: `${k.progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-50 text-xs">
            <span className="flex items-center gap-1.5 text-slate-500">
              <Smile className="w-3.5 h-3.5 text-emerald-500" />
              <span>{k.mood} • {k.lastActive}</span>
            </span>
            <ArrowLeft className="w-4 h-4 text-slate-300 group-hover:text-primary group-hover:-translate-x-1 transition-all" />
          </div>
        </button>
      ))}
    </div>
  )
}

export default function KidsPage() {
  return (
    <>
      <Title>الأطفال</Title>
      <KidsGrid />
    </>
  )
}