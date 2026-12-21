# تواصُل: واجهة الطفل (٧–١٠)

## التشغيل
```
npm install
npm run dev
```
وافتحي: http://localhost:5173/worship

## الصفحات
- /worship               عبادتي (الرئيسية)
- /worship/wudu          درس الوضوء ← /quiz ← /result ← /sort
- /worship/calm          ركن الهدوء
- /worship/achievements  الإنجازات

## ملفات مهمة
- src/data/journey.js    الأقسام وهدف النجوم وقواعد كسبها
- src/data/wudu.js       نصوص الوضوء والأسئلة
- src/context/ProgressContext.jsx  حفظ التقدّم (localStorage)
