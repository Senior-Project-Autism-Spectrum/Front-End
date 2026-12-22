import React from 'react';

const ACTIVITIES_CATALOG = [
  {
    id: 'trace-letter',
    title: 'تتبع الحرف',
    subtitle: 'امشِ على الحرف خطوة بخطوة بهدوء',
    emoji: '✍️',
    category: 'الكتابة',
    targetPage: 'writing-activities',
    activityParam: 'trace-letter',
    tip: 'ابدأ من النقطة الأولى وتحرك ببطء وانتباه.',
  },
  {
    id: 'build-word',
    title: 'ركّب الكلمة',
    subtitle: 'رتّب الحروف لتكوين كلمة بسيطة',
    emoji: '🧩',
    category: 'الكتابة',
    targetPage: 'writing-activities',
    activityParam: 'build-word',
    tip: 'انطق صوت كل حرف قبل ما تحطه في مكانه.',
  },
  {
    id: 'pattern-match',
    title: 'لعبة الأنماط',
    subtitle: 'اكتشف إيه اللي بيجي بعد كده في الشكل',
    emoji: '🔷',
    category: 'التركيز والأنماط',
    targetPage: 'pattern-game',
    activityParam: null,
    tip: 'بص على اللون والشكل مع بعض بهدوء.',
  },
  {
    id: 'calm-stories',
    title: 'قصص الهدوء',
    subtitle: 'اسمع قصة قصيرة وجاوب على سؤال بسيط',
    emoji: '🌿',
    category: 'الهدوء والمشاعر',
    targetPage: 'calm-down',
    activityParam: null,
    tip: 'خد نفس عميق واسمع القصة كويس قبل الإجابة.',
  },
  {
    id: 'my-videos-watch',
    title: 'فيديوهاتي التعليمية',
    subtitle: 'شاهد فيديو ممتع ومفيد عن الحروف والأرقام',
    emoji: '🎬',
    category: 'الفيديوهات',
    targetPage: 'my-videos',
    activityParam: null,
    tip: 'اختار الفيديو اللي بتحبه وركّز في اللي بيتقال.',
  },
];

function Activities({
  onBack,
  onNext,
  onStartActivity,
  onNavigatePage,
  completedActivities = {},
}) {
  const activities = ACTIVITIES_CATALOG.map((item) => ({
    ...item,
    completed: Boolean(completedActivities[item.id]),
  }));

  const completedCount = activities.filter((item) => item.completed).length;
  const progressPercent = Math.round((completedCount / activities.length) * 100);

  const handleLaunchActivity = (item) => {
    if (item.targetPage === 'writing-activities' && onStartActivity) {
      onStartActivity(item.category, item.activityParam);
      return;
    }

    if (onNavigatePage) {
      onNavigatePage(item.targetPage);
    }
  };

  return (
    <div dir="rtl" className="mobile-container activities-page">
      <div className="act-shell">
        <div className="page-header act-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="act-top-tag">أنشطتي</span>
        </div>

        <div className="act-hero">
          <h2 className="page-title act-main-title">أنشطتي</h2>
          <p className="page-subtitle act-subtitle">
            أنهيت {completedCount} من {activities.length} أنشطة اليوم
          </p>

          <div className="act-summary-bar">
            <div className="act-summary-meta">
              <span>تقدّم الأنشطة الفعلي</span>
              <strong>{progressPercent}%</strong>
            </div>
            <div className="act-summary-track">
              <div
                className="act-summary-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="activities-list">
          {activities.map((item) => (
            <div
              key={item.id}
              className={`act-card ${item.completed ? 'is-completed' : ''}`}
            >
              <div className="act-card-head">
                <div className="act-icon-box">{item.emoji}</div>

                <div className="act-info">
                  <span className="act-category">{item.category}</span>
                  <h3 className="act-title">{item.title}</h3>
                  <p className="act-desc">{item.subtitle}</p>
                </div>

                <span
                  className={`act-status-badge ${
                    item.completed ? 'is-done' : 'is-pending'
                  }`}
                >
                  {item.completed ? '✓ مكتمل' : 'لم يكتمل'}
                </span>
              </div>

              <div className="act-card-footer">
                <span className="act-tip-text">💡 {item.tip}</span>
                <button
                  type="button"
                  className={`act-open-btn ${item.completed ? 'is-repeat' : ''}`}
                  onClick={() => handleLaunchActivity(item)}
                >
                  {item.completed ? 'إعادة النشاط ←' : 'ابدأ النشاط ←'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {onNext && (
          <div className="act-footer-bar">
            <span className="act-footer-note">
              يتم تحديث حالة «مكتمل» تلقائياً عند إنهاء كل نشاط بنجاح
            </span>
            <button
              type="button"
              className="primary-btn act-next-btn"
              onClick={onNext}
            >
              التالي ←
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Activities;