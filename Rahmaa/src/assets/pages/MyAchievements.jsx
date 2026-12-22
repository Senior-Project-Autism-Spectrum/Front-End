import React, { useMemo } from 'react';

const ACHIEVEMENTS_LIST = [
  {
    id: 'five-activities',
    title: 'إتمام 5 أنشطة',
    desc: 'بداية رائعة ومستمرة في استكشاف الأنشطة اليومية',
  },
  {
    id: 'watched-video',
    title: 'مشاهدة الفيديوهات',
    desc: 'متابعة الفيديوهات التعليمية والاجتماعية بتركيز',
  },
  {
    id: 'write-understand',
    title: 'الكتابة والفهم',
    desc: 'تتبع الحروف وتركيب الكلمات وفهم الجمل والأسئلة',
  },
  {
    id: 'social-situations',
    title: 'المواقف الاجتماعية',
    desc: 'التدرب على المواقف اليومية والتعبير بهدوء',
  },
  {
    id: 'solved-story',
    title: 'حل القصص',
    desc: 'فهم الأحداث والربط بين المواقف في القصص',
  },
];

const MyAchievements = ({
  onBack,
  onNext,
  totalStars,
  stars,
  unlockedAchievements,
  achievements,
}) => {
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

  const unlockedSet = useMemo(() => {
    const set = new Set();
    const source = unlockedAchievements ?? achievements;

    if (source && typeof source === 'object' && !Array.isArray(source)) {
      Object.entries(source).forEach(([key, val]) => {
        if (Boolean(val)) set.add(key);
      });
      return set;
    }

    if (Array.isArray(source)) {
      source.forEach((item) => {
        if (typeof item === 'string') {
          set.add(item);
        } else if (
          item &&
          typeof item === 'object' &&
          item.unlocked !== false &&
          item.earned !== false
        ) {
          const key = item.id || item.key;
          if (key) set.add(key);
        }
      });
      return set;
    }

    try {
      const saved = window.localStorage.getItem('app_unlocked_achievements');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          Object.entries(parsed).forEach(([key, val]) => {
            if (Boolean(val)) set.add(key);
          });
        }
      }
    } catch {
      // تجاهل أخطاء التخزين
    }

    return set;
  }, [unlockedAchievements, achievements]);

  const unlockedCount = ACHIEVEMENTS_LIST.filter((item) =>
    unlockedSet.has(item.id)
  ).length;
  const completionPercent = Math.round(
    (unlockedCount / ACHIEVEMENTS_LIST.length) * 100
  );

  return (
    <div dir="rtl" className="mobile-container ach-page">
      <div className="ach-shell">
        <div className="page-header ach-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="ach-top-tag">إنجازاتي</span>
        </div>

        <div className="ach-hero">
          <h1 className="page-title ach-main-title">إنجازاتي</h1>
          <p className="page-subtitle ach-subtitle">
            كل خطوة بتعملها بتقرّبك أكتر وبتزوّد نجومك
          </p>
        </div>

        <div className="ach-layout">
          {/* ملخص النجوم والإنجازات */}
          <aside className="ach-summary-panel">
            <div className="ach-panel-head">
              <h2 className="section-heading ach-panel-title">ملخص الإنجاز</h2>
              <span className="ach-percent-pill">{completionPercent}%</span>
            </div>

            <div className="ach-metrics-grid">
              <div className="ach-metric-card">
                <span className="ach-metric-label">نجومي</span>
                <strong className="ach-metric-value">{resolvedStars} ⭐</strong>
              </div>

              <div className="ach-metric-card">
                <span className="ach-metric-label">الإنجازات المفتوحة</span>
                <strong className="ach-metric-value">
                  {unlockedCount} من {ACHIEVEMENTS_LIST.length}
                </strong>
              </div>
            </div>

            <div className="ach-progress-wrap">
              <div className="ach-progress-label">
                <span>نسبة فتح الشارات</span>
                <strong>{completionPercent}%</strong>
              </div>
              <div className="ach-progress-track">
                <div
                  className="ach-progress-fill"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </div>

            <p className="ach-encouragement-note">
              استمر في إتمام الأنشطة والقصص والفيديوهات لفتح المزيد من الشارات.
            </p>
          </aside>

          {/* قائمة الإنجازات */}
          <section className="ach-list-panel">
            <div className="ach-panel-head">
              <div>
                <h2 className="section-heading ach-panel-title">شارات الإنجاز</h2>
                <p className="section-desc ach-panel-desc">
                  الإنجازات المفتوحة تظهر بلون أوضح ورسالة تشجيع
                </p>
              </div>
              <span className="ach-count-tag">
                {unlockedCount}/{ACHIEVEMENTS_LIST.length}
              </span>
            </div>

            <div className="ach-items-list">
              {ACHIEVEMENTS_LIST.map((item) => {
                const isUnlocked = unlockedSet.has(item.id);
                return (
                  <div
                    key={item.id}
                    className={`ach-badge-card ${
                      isUnlocked ? 'is-unlocked' : 'is-locked'
                    }`}
                  >
                    <div className="ach-badge-top">
                      <strong className="ach-badge-title">
                        <span className="ach-badge-icon">
                          {isUnlocked ? '🏅' : '🔒'}
                        </span>
                        <span>{item.title}</span>
                      </strong>
                      <span
                        className={`ach-status-pill ${
                          isUnlocked ? 'is-open' : 'is-closed'
                        }`}
                      >
                        {isUnlocked ? 'مفتوح' : 'قيد الفتح'}
                      </span>
                    </div>
                    <p className="ach-badge-desc">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <div className="ach-footer-bar">
          <span className="ach-footer-note">
            كل شارة مفتوحة تعكس تقدماً فعلياً في رحلة التعلم
          </span>
          <button
            type="button"
            className="primary-btn ach-next-btn"
            onClick={onNext || onBack}
          >
            {onNext ? 'العودة لمركز الألعاب ←' : 'رجوع ←'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MyAchievements;