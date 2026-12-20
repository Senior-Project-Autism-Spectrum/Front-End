import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  ArrowRight,
  Send,
  Check,
  Sparkles,
  Clock,
  BookOpen,
  Gamepad2,
  Heart,
  Wind,
  MessageCircle,
  Trophy,
  Sun,
  Video,
  Users,
  CheckCircle2,
} from 'lucide-react'
import { card } from '../components/ui'
import { kids } from '../data/mockData'

const sectionIcons = {
  العب: Gamepad2,
  مشاعري: Heart,
  اهدأ: Wind,
  أتكلم: MessageCircle,
  جوائزي: Trophy,
  يومي: Sun,
  فيديوهاتي: Video,
  قراءة: BookOpen,
  'مواقف اجتماعية': Users,
  'أتعلّم الصلاة': Sun,
  'ركن الهدوء': Wind,
  إنجازاتي: Trophy,
}

const recsByTrack = {
  '4–6 سنوات': [
    { id: 'r1', section: 'العب', title: 'لعبة أعمل إيه؟ (تمثيل وتخمين)', desc: 'مفيدة لتعزيز الفهم الاجتماعي وتقليد المواقف البسيطة.' },
    { id: 'r2', section: 'العب', title: 'لعبة إيه اللي ناقص؟ (كمّل الشكل)', desc: 'تقوّي الانتباه البصري والتركيز الهادئ.' },
    { id: 'r3', section: 'مشاعري', title: 'تحديد المشاعر اليومية (سعيد، حزين، خائف، غاضب)', desc: 'يساعد الطفل على ربط تعبيرات الوجه بالشعور المناسب.' },
    { id: 'r4', section: 'اهدأ', title: 'تمرين التنفس (شهيق وزفير ببطء)', desc: 'ممتاز قبل النوم أو عند الشعور بالتوتر.' },
    { id: 'r5', section: 'اهدأ', title: 'صوت المطر وفقاعات الهدوء', desc: 'جلسة قصيرة للاسترحاء لمدة 5 دقائق.' },
    { id: 'r6', section: 'أتكلم', title: 'التدريب على التعبير عن الاحتياجات (جعان / عطشان / عايز ألعب)', desc: 'شجّع الطفل على استخدام البطاقات أو النطق بها في البيت.' },
    { id: 'r7', section: 'يومي', title: 'ترتيب الروتين الصباحي (أصحى، أغسل أسناني، الفطار)', desc: 'يعطي الطفل إحساسًا بالأمان والاستقلالية.' },
    { id: 'r8', section: 'فيديوهاتي', title: 'قصة وسؤال: يوم في الحديقة', desc: 'مشاهدة مشتركة مع ولي الأمر وطرح سؤالين بسيطين بعدها.' },
  ],
  '7–10 سنوات': [
    { id: 'r10', section: 'العب', title: 'رتّب الحكاية ورتّب النمط', desc: 'تنمّي التفكير التسلسلي والانتباه للتفاصيل.' },
    { id: 'r11', section: 'العب', title: 'أوجد الاختلافات (3 فروق) وبازل الصورة', desc: 'ترفع التركيز البصري والصبر أثناء الحل.' },
    { id: 'r12', section: 'قراءة', title: 'تركيب الكلمة ومعاني الجملة', desc: 'تقوّي الفهم القرائي وربط الكلمات بمعناها.' },
    { id: 'r13', section: 'قراءة', title: 'تعلّم قراءة: قصة سلمى والحديقة', desc: 'قراءة هادئة مع أسئلة سريعة بعد القصة.' },
    { id: 'r14', section: 'مواقف اجتماعية', title: 'مقياس المشاعر وشدة الشعور (1 إلى 4)', desc: 'يساعد الطفل على تقييم درجة التوتر والتعبير عنها.' },
    { id: 'r15', section: 'مواقف اجتماعية', title: 'التعامل مع التوتر عند الخلاف', desc: 'تمثيل الموقف بهدوء واقتراح بدائل للرد.' },
    { id: 'r16', section: 'أتعلّم الصلاة', title: 'خطوات الوضوء (7 خطوات) وأركان الصلاة', desc: 'مراجعة عملية مبسطة خطوة بخطوة في البيت.' },
    { id: 'r17', section: 'ركن الهدوء', title: 'تمرين التنفس (شهيق 4 ثواني / زفير 4 ثواني)', desc: 'استخدامه عند الشعور بالغضب أو قبل المذاكرة.' },
  ],
}

const frequencies = ['يوميًا (5 دقائق)', '3 مرات أسبوعيًا', 'تركيز هذا الأسبوع']

export default function Recs() {
  const { id } = useParams()
  const navigate = useNavigate()
  const kid = kids.find((k) => k.id === Number(id))
  const track = kid?.track || '7–10 سنوات'
  const trackRecs = recsByTrack[track] || recsByTrack['7–10 سنوات']
  const sections = ['الكل', ...new Set(trackRecs.map((r) => r.section))]

  const [activeSection, setActiveSection] = useState('الكل')
  const [selectedIds, setSelectedIds] = useState([])
  const [frequency, setFrequency] = useState(frequencies[0])
  const [note, setNote] = useState('')
  const [sentRecs, setSentRecs] = useState([
    {
      id: 'init-1',
      date: 'منذ يومين',
      frequency: 'يوميًا (5 دقائق)',
      items: [trackRecs[0]?.title].filter(Boolean),
      note: 'نبدأ بهدوء ونشجّع الطفل بعد كل محاولة ناجحة.',
    },
  ])

  const filtered =
    activeSection === 'الكل'
      ? trackRecs
      : trackRecs.filter((r) => r.section === activeSection)

  const toggleSelect = (recId) => {
    setSelectedIds((prev) =>
      prev.includes(recId) ? prev.filter((item) => item !== recId) : [...prev, recId]
    )
  }

  const handleSend = (e) => {
    e.preventDefault()
    if (selectedIds.length === 0) {
      toast.warning('اختر نشاطًا واحدًا على الأقل قبل إرسال التوصية.')
      return
    }

    const pickedTitles = trackRecs
      .filter((r) => selectedIds.includes(r.id))
      .map((r) => r.title)

    setSentRecs((prev) => [
      {
        id: Date.now().toString(),
        date: 'الآن',
        frequency,
        items: pickedTitles,
        note: note.trim(),
      },
      ...prev,
    ])

    setSelectedIds([])
    setNote('')
    toast.success(`تم إرسال التوصية لولي أمر ${kid?.name || 'الطفل'} بنجاح`)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="space-y-6"
    >
      {/* الهيدر */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => navigate(`/children/${id}`)}
          className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 cursor-pointer shrink-0"
        >
          <ArrowRight className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            إرسال توصية {kid ? `لولي أمر ${kid.name}` : 'لولي الأمر'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            المسار: {track} • اختر الأنشطة المناسبة للممارسة في المنزل
          </p>
        </div>
      </div>

      {/* فلتر الأقسام */}
      <div className="flex flex-wrap items-center gap-2">
        {sections.map((sec) => {
          const active = activeSection === sec
          return (
            <button
              key={sec}
              type="button"
              onClick={() => setActiveSection(sec)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                active
                  ? 'bg-primary text-white shadow-sm'
                  : 'bg-white border border-slate-200 text-slate-600 hover:border-blue-300 hover:text-primary'
              }`}
            >
              {sec}
            </button>
          )
        })}
      </div>

      {/* قائمة الأنشطة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filtered.map((rec) => {
          const isSelected = selectedIds.includes(rec.id)
          const Icon = sectionIcons[rec.section] || Sparkles
          return (
            <button
              key={rec.id}
              type="button"
              onClick={() => toggleSelect(rec.id)}
              className={`${card} p-4 text-right flex items-start gap-3 transition-all cursor-pointer border ${
                isSelected
                  ? 'border-primary bg-soft/40 ring-2 ring-primary/15'
                  : 'border-slate-100 hover:border-blue-200'
              }`}
            >
              <span
                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                  isSelected ? 'bg-primary text-white' : 'bg-soft text-primary'
                }`}
              >
                {isSelected ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-primary bg-soft px-2 py-0.5 rounded-full">
                    {rec.section}
                  </span>
                </div>
                <div className="text-sm font-bold text-slate-800 mt-1.5 leading-snug">
                  {rec.title}
                </div>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">{rec.desc}</p>
              </div>
            </button>
          )
        })}
      </div>

      {/* فورم الإرسال */}
      <form onSubmit={handleSend} className={`${card} p-4 sm:p-5 space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-sm font-bold text-slate-800">تفاصيل التوصية</h2>
          <span className="text-xs font-semibold text-primary bg-soft px-3 py-1 rounded-full">
            تم اختيار {selectedIds.length} نشاط
          </span>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-600 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-primary" />
            <span>وتيرة التطبيق المقترحة</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {frequencies.map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setFrequency(freq)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
                  frequency === freq
                    ? 'bg-soft text-primary border-blue-200'
                    : 'bg-slate-50 text-slate-600 border-slate-100 hover:bg-slate-100'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-600">
            ملاحظة إضافية لولي الأمر (اختياري)
          </label>
          <textarea
            rows={3}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="مثال: يُفضّل تطبيق النشاط بعد الراحة مع تشجيع الطفل بنجمة عند الإتمام..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-700 outline-none focus:border-blue-300 resize-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => navigate(`/children/${id}`)}
            className="px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer"
          >
            إلغاء
          </button>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 bg-primary text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>إرسال التوصية لولي الأمر</span>
          </button>
        </div>
      </form>

      {/* سجل التوصيات المرسلة */}
      <div className={`${card} p-4 sm:p-5 space-y-3`}>
        <h3 className="text-sm font-bold text-slate-800">التوصيات المرسلة سابقًا</h3>
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {sentRecs.map((rec) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{rec.frequency}</span>
                  </span>
                  <span className="text-[11px] text-slate-400">{rec.date}</span>
                </div>
                <ul className="list-disc list-inside text-xs text-slate-700 space-y-1">
                  {rec.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {rec.note && (
                  <p className="text-xs text-slate-500 border-t border-slate-200/70 pt-2">
                    {rec.note}
                  </p>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  )
}