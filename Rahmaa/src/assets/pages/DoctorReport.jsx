import React, { useMemo, useState } from 'react';

const ACHIEVEMENT_META = [
  { id: 'five-activities', title: 'إتمام 5 أنشطة' },
  { id: 'watched-video', title: 'مشاهدة الفيديوهات' },
  { id: 'write-understand', title: 'الكتابة والفهم' },
  { id: 'social-situations', title: 'المواقف الاجتماعية' },
  { id: 'solved-story', title: 'حل القصص' },
];

const MOOD_OPTIONS = ['هادئ ومتفاعل', 'منتبه ومركز', 'يحتاج تشجيع هادئ'];

const DoctorReport = ({
  onBack,
  onNext,
  onOpenAchievements,
  stars,
  totalStars,
  unlockedAchievements,
  achievements,
  completedActivitiesCount,
  totalActivitiesCount,
  dailyReportItems = [],
  childName = 'الطفل',
}) => {
  const [moodStatus, setMoodStatus] = useState('هادئ ومتفاعل');
  const [focusNote, setFocusNote] = useState(
    'استجابة جيدة للتعليمات البصرية المباشرة والأنشطة المتدرجة بدون تشتت حسي.'
  );
  const [copied, setCopied] = useState(false);

  const resolvedStars = useMemo(() => {
    if (typeof totalStars === 'number') return totalStars;
    if (typeof stars === 'number') return stars;
    try {
      const saved = window.localStorage.getItem('app_total_stars');
      if (saved !== null && saved !== '') {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed)) return parsed;
      }
    } catch {
      // تجاهل أخطاء التخزين
    }
    return 0;
  }, [totalStars, stars]);

  const unlockedKnownIds = useMemo(() => {
    const source = unlockedAchievements ?? achievements;
    let rawKeys = [];

    if (source && typeof source === 'object' && !Array.isArray(source)) {
      rawKeys = Object.entries(source)
        .filter(([, isUnlocked]) => Boolean(isUnlocked))
        .map(([key]) => key);
    } else if (Array.isArray(source)) {
      rawKeys = source
        .filter((item) => {
          if (typeof item === 'string') return true;
          if (item && typeof item === 'object') {
            return item.unlocked !== false && item.earned !== false;
          }
          return false;
        })
        .map((item) =>
          typeof item === 'string' ? item : item.id || item.key || item.title
        );
    } else {
      try {
        const saved = window.localStorage.getItem('app_unlocked_achievements');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
            rawKeys = Object.entries(parsed)
              .filter(([, isUnlocked]) => Boolean(isUnlocked))
              .map(([key]) => key);
          }
        }
      } catch {
        // تجاهل أخطاء التخزين
      }
    }

    const knownSet = new Set(ACHIEVEMENT_META.map((a) => a.id));
    return Array.from(new Set(rawKeys.filter((key) => knownSet.has(key))));
  }, [unlockedAchievements, achievements]);

  const resolvedCompletedActivities = useMemo(() => {
    if (typeof completedActivitiesCount === 'number') {
      return Math.max(0, completedActivitiesCount);
    }
    if (Array.isArray(dailyReportItems) && dailyReportItems.length > 0) {
      return dailyReportItems.filter((item) => item?.completed || item?.done).length;
    }
    return 0;
  }, [completedActivitiesCount, dailyReportItems]);

  const resolvedTotalActivities = useMemo(() => {
    if (typeof totalActivitiesCount === 'number' && totalActivitiesCount > 0) {
      return totalActivitiesCount;
    }
    if (Array.isArray(dailyReportItems) && dailyReportItems.length > 0) {
      return dailyReportItems.length;
    }
    return 6;
  }, [totalActivitiesCount, dailyReportItems]);

  const formattedAchievements =
    unlockedKnownIds.length > 0
      ? unlockedKnownIds
          .map((id) => ACHIEVEMENT_META.find((a) => a.id === id)?.title || id)
          .join('، ')
      : 'لم تُفتح إنجازات جديدة بعد في هذه الجلسة';

  const summaryText = [
    `تقرير متابعة — ${childName}`,
    `الحالة العامة: ${moodStatus}`,
    `الأنشطة المنجزة: ${resolvedCompletedActivities} من ${resolvedTotalActivities}`,
    `إجمالي النجوم المكتسبة: ${resolvedStars} ⭐`,
    `الإنجازات المفتوحة: ${unlockedKnownIds.length} من ${ACHIEVEMENT_META.length} (${formattedAchievements})`,
    `ملاحظات الجلسة: ${focusNote}`,
  ].join('\n');

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div dir="rtl" className="mobile-container doc-report-page">
      <div className="doc-report-shell">
        <div className="page-header doc-report-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="doc-report-top-tag">تقرير الدكتور والمتابعة</span>
        </div>

        <div className="doc-report-hero">
          <h1 className="page-title doc-report-main-title">تقرير المتابعة</h1>
          <p className="page-subtitle doc-report-subtitle">
            ملخص هادئ ومباشر لأداء {childName} والأنشطة المنجزة فعلياً
          </p>
        </div>

        <div className="doc-report-grid">
          <section className="doc-report-card doc-summary-card">
            <div className="doc-card-head">
              <h2 className="section-heading doc-card-title">ملخص التقدم</h2>
              <span className="doc-live-pill">بيانات حية</span>
            </div>
            <p className="section-desc doc-card-desc">
              محسوب من الأنشطة المنجزة فعلياً والنجوم المكتسبة لـ {childName}
            </p>

            <div className="doc-metrics-row">
              <div className="doc-metric-box">
                <span className="doc-metric-label">الأنشطة المنجزة</span>
                <strong className="doc-metric-value">
                  {resolvedCompletedActivities} من {resolvedTotalActivities}
                </strong>
              </div>

              <div className="doc-metric-box">
                <span className="doc-metric-label">إجمالي النجوم</span>
                <strong className="doc-metric-value">{resolvedStars} ⭐</strong>
              </div>

              <div className="doc-metric-box">
                <span className="doc-metric-label">الإنجازات المفتوحة</span>
                <strong className="doc-metric-value">
                  {unlockedKnownIds.length} من {ACHIEVEMENT_META.length}
                </strong>
              </div>
            </div>

            <div className="doc-achievements-box">
              <strong>الإنجازات:</strong> {formattedAchievements}
            </div>

            {onOpenAchievements && (
              <button
                type="button"
                className="doc-achievements-btn"
                onClick={onOpenAchievements}
              >
                عرض صفحة إنجازاتي ←
              </button>
            )}
          </section>

          <section className="doc-report-card doc-notes-card">
            <div className="doc-card-head">
              <h2 className="section-heading doc-card-title">الحالة والملاحظات</h2>
              <span className="doc-child-tag">{childName}</span>
            </div>
            <p className="section-desc doc-card-desc">
              اختار الحالة الأنسب للطفل أثناء الجلسة
            </p>

            <div className="doc-mood-pills">
              {MOOD_OPTIONS.map((status) => (
                <button
                  key={status}
                  type="button"
                  className={`doc-mood-pill ${
                    moodStatus === status ? 'is-selected' : ''
                  }`}
                  onClick={() => setMoodStatus(status)}
                >
                  {status}
                </button>
              ))}
            </div>

            <textarea
              className="doc-note-textarea"
              value={focusNote}
              onChange={(e) => setFocusNote(e.target.value)}
              rows={4}
            />

            <button
              type="button"
              className="primary-btn doc-copy-btn"
              onClick={handleCopyReport}
            >
              {copied ? 'تم نسخ التقرير ✓' : 'نسخ التقرير للدكتور'}
            </button>
          </section>
        </div>

        <div className="doc-report-footer">
          <span className="doc-footer-hint">
            الأرقام تتحدث تلقائياً حسب الأنشطة التي ينهيها الطفل فعلياً
          </span>
          <button
            type="button"
            className="primary-btn doc-next-btn"
            onClick={onNext || onBack}
          >
            {onNext ? 'التالي ←' : 'إنهاء والعودة ←'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorReport;