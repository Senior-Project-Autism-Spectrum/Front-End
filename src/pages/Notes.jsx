import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { ArrowRight, Lock, FileText, Target, Send, CheckCircle2, Plus } from 'lucide-react'
import { card } from '../components/ui'
import { kids } from '../data/mockData'

const initialNotes = [
  {
    id: 1,
    text: 'تحسّن ملحوظ في الاستجابة البصرية والقدرة على تمييز تعابير الوجه خلال الأنشطة.',
    goal: 'التعبير عن المشاعر',
    date: 'منذ 3 أيام',
    sharedWithParent: true,
  },
  {
    id: 2,
    text: 'يحتاج إلى وقت أطول للانتقال من نشاط اللعب إلى نشاط القراءة، يُفضّل التدرّج الصوتي.',
    goal: 'الانتقال الهادئ بين الأنشطة',
    date: 'منذ أسبوع',
    sharedWithParent: false,
  },
]

export default function Notes() {
  const { id } = useParams()
  const navigate = useNavigate()
  const kid = kids.find((k) => k.id === Number(id))

  const [notes, setNotes] = useState(initialNotes)
  const [text, setText] = useState('')
  const [goal, setGoal] = useState('')
  const [shareInReport, setShareInReport] = useState(false)

  const handleAdd = (e) => {
    e.preventDefault()
    if (!text.trim()) {
      toast.error('اكتب نص الملاحظة أولًا')
      return
    }

    const newNote = {
      id: Date.now(),
      text: text.trim(),
      goal: goal.trim(),
      date: 'الآن',
      sharedWithParent: shareInReport,
    }

    setNotes((prev) => [newNote, ...prev])
    setText('')
    setGoal('')
    setShareInReport(false)

    if (shareInReport) {
      toast.success('تم حفظ الملاحظة وإرسالها لتقرير ولي الأمر')
    } else {
      toast.success('تم حفظ الملاحظة في ملف الطفل (خاصة بك)')
    }
  }

  const handleSendToReport = (noteId) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, sharedWithParent: true } : n)),
    )
    toast.success('تمت إضافة الملاحظة إلى تقرير ولي الأمر')
  }

  return (
    <div className="space-y-6">
      <header className="flex items-center gap-3">
        <button
          onClick={() => navigate(`/children/${id}`)}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">
            {kid ? `ملاحظات وأهداف ${kid.name}` : 'الملاحظات والأهداف'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            سجل متابعة خاص بالأخصائي مع إمكانية إرسال الملاحظة لتقرير ولي الأمر.
          </p>
        </div>
      </header>

      <div className="bg-soft text-primary text-xs rounded-xl px-4 py-3 flex items-center gap-2.5">
        <Lock className="w-4 h-4 shrink-0" />
        <span>
          الملاحظات هنا <strong>خاصة بك فقط</strong> ولا تظهر لولي الأمر إلا إذا اخترت إرسالها في تقرير الطفل (ولا تُرسل في الشات).
        </span>
      </div>

      {/* فورم إضافة ملاحظة */}
      <form onSubmit={handleAdd} className={`${card} p-5 space-y-4`}>
        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">ملاحظة جديدة</label>
          <textarea
            rows={3}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="اكتب ملاحظتك عن تقدم الطفل..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-800 outline-none focus:bg-white focus:border-blue-300 transition-colors resize-none"
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-800 mb-2">هدف للمتابعة (اختياري)</label>
          <div className="relative">
            <Target className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="مثال: التعبير عن المشاعر"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pr-10 pl-4 py-2.5 text-sm text-slate-800 outline-none focus:bg-white focus:border-blue-300 transition-colors"
            />
          </div>
        </div>

        <label className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:bg-slate-100/70 transition-colors">
          <input
            type="checkbox"
            checked={shareInReport}
            onChange={(e) => setShareInReport(e.target.checked)}
            className="mt-0.5 w-4 h-4 accent-primary cursor-pointer"
          />
          <div>
            <div className="text-sm font-semibold text-slate-800">
              إرسال هذه الملاحظة في تقرير ولي الأمر
            </div>
            <div className="text-xs text-slate-500 mt-0.5">
              ستظهر كملاحظة داخل تقرير الطفل في لوحة ولي الأمر (وليس داخل الشات).
            </div>
          </div>
        </label>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 rounded-full py-3 bg-primary text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>{shareInReport ? 'حفظ وإرسال لتقرير ولي الأمر' : 'حفظ الملاحظة'}</span>
        </button>
      </form>

      {/* قائمة الملاحظات السابقة */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800">
          الملاحظات السابقة ({notes.length})
        </h2>

        {notes.map((n) => (
          <div key={n.id} className={`${card} p-4 space-y-3`}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <FileText className="w-3.5 h-3.5" />
                <span>{n.date}</span>
              </div>

              {n.sharedWithParent ? (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>مُرسلة لتقرير ولي الأمر</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-full">
                  <Lock className="w-3 h-3" />
                  <span>خاصة بالأخصائي</span>
                </span>
              )}
            </div>

            <p className="text-sm text-slate-700 leading-relaxed">{n.text}</p>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-50">
              {n.goal ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-soft text-primary px-3 py-1 rounded-full">
                  <Target className="w-3.5 h-3.5" />
                  <span>الهدف: {n.goal}</span>
                </span>
              ) : (
                <span />
              )}

              {!n.sharedWithParent && (
                <button
                  onClick={() => handleSendToReport(n.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>إرسال لتقرير ولي الأمر</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}