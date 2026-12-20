import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Camera, User, Mail, Phone, Briefcase, Save, RotateCcw } from 'lucide-react'
import { card } from '../components/ui'
import { specialistProfile } from '../data/mockData'

const defaultValues = {
  name: specialistProfile.name,
  email: 'ahmed.ali@tawasol.com',
  phone: '01012345678',
  specialty: specialistProfile.role,
  bio: 'أخصائي تخاطب وتعديل سلوك بخبرة في دعم أطفال طيف التوحد وتنمية المهارات الاجتماعية والعاطفية.',
}

export default function Profile() {
  const [avatar, setAvatar] = useState(null)
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ defaultValues })

  const currentName = watch('name')
  const currentSpecialty = watch('specialty')

  const handleAvatar = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setAvatar(URL.createObjectURL(file))
    toast.success('تم اختيار الصورة بنجاح')
  }

  const handleReset = () => {
    reset(defaultValues)
    setAvatar(null)
    toast('تم التراجع عن التعديلات')
  }

  const onSubmit = () => {
    toast.success('تم حفظ البيانات الشخصية بنجاح')
  }

  const inputClass = (hasError) =>
    `w-full bg-slate-50 border rounded-xl pr-10 pl-4 py-2.5 text-sm text-slate-800 outline-none focus:bg-white transition-colors placeholder:text-slate-400 ${
      hasError ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 focus:border-blue-300'
    }`

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      <header>
        <h1 className="text-2xl font-bold text-slate-800">الملف الشخصي</h1>
        <p className="text-xs text-slate-500 mt-1">
          بياناتك الشخصية والمهنية التي تظهر لأولياء الأمور.
        </p>
      </header>

      <section className={`${card} p-6 space-y-6`}>
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pb-5 border-b border-slate-100">
          <div className="relative w-20 h-20 shrink-0">
            {avatar ? (
              <img
                src={avatar}
                alt="صورة الأخصائي"
                className="w-20 h-20 rounded-full object-cover border border-slate-200"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-soft text-primary font-bold text-2xl flex items-center justify-center border border-blue-100">
                {specialistProfile.initials}
              </div>
            )}
            <label
              title="تغيير الصورة"
              className="absolute -bottom-1 -left-1 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shadow-md cursor-pointer hover:opacity-95 transition-opacity"
            >
              <Camera className="w-4 h-4" />
              <input type="file" accept="image/*" onChange={handleAvatar} className="hidden" />
            </label>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-800">{currentName || 'الأخصائي'}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{currentSpecialty}</p>
            <p className="text-[11px] text-slate-400 mt-1">صورة اختيارية (JPG أو PNG)</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">الاسم الكامل</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                {...register('name', {
                  required: 'الاسم مطلوب',
                  minLength: { value: 3, message: 'الاسم لا يقل عن 3 أحرف' },
                })}
                placeholder="اسم الأخصائي"
                className={inputClass(errors.name)}
              />
            </div>
            {errors.name && <p className="text-[11px] text-rose-500 mt-1">{errors.name.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">التخصص</label>
            <div className="relative">
              <Briefcase className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                {...register('specialty', { required: 'التخصص مطلوب' })}
                placeholder="مثال: أخصائي تخاطب"
                className={inputClass(errors.specialty)}
              />
            </div>
            {errors.specialty && <p className="text-[11px] text-rose-500 mt-1">{errors.specialty.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">البريد الإلكتروني</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                dir="ltr"
                {...register('email', {
                  required: 'البريد الإلكتروني مطلوب',
                  pattern: { value: /^\S+@\S+\.\S+$/, message: 'صيغة البريد غير صحيحة' },
                })}
                placeholder="name@example.com"
                className={`${inputClass(errors.email)} text-left`}
              />
            </div>
            {errors.email && <p className="text-[11px] text-rose-500 mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1.5">رقم الهاتف</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                dir="ltr"
                {...register('phone', {
                  required: 'رقم الهاتف مطلوب',
                  pattern: { value: /^01[0125]\d{8}$/, message: 'أدخل رقم هاتف مصري صحيح (11 رقمًا)' },
                })}
                placeholder="01xxxxxxxxx"
                className={`${inputClass(errors.phone)} text-left`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-rose-500 mt-1">{errors.phone.message}</p>}
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1.5">نبذة عني</label>
          <textarea
            rows={3}
            {...register('bio')}
            placeholder="اكتب نبذة مختصرة عن خبرتك وأسلوب عملك..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-800 outline-none focus:bg-white focus:border-blue-300 transition-colors resize-none"
          />
        </div>

        <div className="flex flex-col-reverse sm:flex-row items-center justify-end gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={handleReset}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إلغاء</span>
          </button>
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-primary text-white text-sm font-semibold shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>حفظ البيانات</span>
          </button>
        </div>
      </section>
    </form>
  )
}