import React, { useState } from 'react';

const WritingAndUnderstanding = ({
  onBack,
  onNext,
  onStartActivity,
  onEarnStars,
}) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [awardedSteps, setAwardedSteps] = useState({});

  const awardOnce = (stepKey, amount = 5, achievementId = 'write-understand') => {
    if (awardedSteps[stepKey]) return;
    setAwardedSteps((prev) => ({
      ...prev,
      [stepKey]: true,
    }));
    if (onEarnStars) {
      onEarnStars(amount, achievementId);
    }
  };

  const writingItems = [
    {
      id: 'trace-letter',
      title: 'اكتب الحرف',
      subtitle: 'تتبع الحرف بصباعك',
      badge: 'ا',
      focusSection: 'writing',
    },
    {
      id: 'build-word',
      title: 'اكتب الكلمة',
      subtitle: 'رتّب الحروف في كلمة',
      badge: '✋',
      focusSection: 'writing',
    },
  ];

  const understandingItems = [
    {
      id: 'understand-sentence',
      title: 'افهم الجملة',
      subtitle: 'اختار المعنى الصح',
      badge: 'ا',
      focusSection: 'understanding',
    },
    {
      id: 'quick-questions',
      title: 'أسئلة سريعة',
      subtitle: 'جاوب على أسئلة قصيرة',
      badge: 'أ',
      focusSection: 'understanding',
    },
  ];

  const handleCardClick = (item) => {
    setSelectedCard(item.id);
    awardOnce(`card-${item.id}`, 5, 'write-understand');
    if (onStartActivity) {
      onStartActivity(item.focusSection, item.id);
    }
  };

  const handleActionButton = (focusSection) => {
    awardOnce(`btn-${focusSection}`, 5, 'write-understand');
    if (onStartActivity) {
      onStartActivity(focusSection, null);
    } else if (onNext) {
      onNext();
    }
  };

  return (
    <div dir="rtl" className="mobile-container wu-page">
      <div className="wu-content-wrap">
        {/* الهيدر */}
        <div className="page-header wu-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="wu-top-tag">كتابة وفهم</span>
        </div>

        <div className="wu-hero">
          <h1 className="page-title wu-main-title">كتابة وفهم</h1>
          <p className="wu-hero-sub">اختر المسار اللي تحب تبدأ بيه النهاردة</p>
        </div>

        <div className="wu-tracks-grid">
          {/* قسم الكتابة */}
          <section className="section-block wu-track-card is-writing">
            <div className="wu-track-top">
              <span className="wu-track-pill is-writing">المسار الأول • 01</span>
              <h2 className="section-heading">الكتابة</h2>
              <p className="section-desc">اتعلم ترسم الحروف خطوة بخطوة</p>
            </div>

            <div className="wu-cards-list">
              {writingItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`activity-card wu-item-card ${
                    selectedCard === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleCardClick(item)}
                >
                  <div className="activity-card-text">
                    <span className="wu-item-step">خطوة {idx + 1}</span>
                    <span className="activity-card-title">{item.title}</span>
                    <span className="activity-card-sub">{item.subtitle}</span>
                  </div>
                  <div className="activity-badge">{item.badge}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="primary-btn wu-track-btn is-writing"
              onClick={() => handleActionButton('writing')}
            >
              ابدأ الكتابة
            </button>
          </section>

          {/* قسم الفهم */}
          <section className="section-block wu-track-card is-understanding">
            <div className="wu-track-top">
              <span className="wu-track-pill is-understanding">المسار الثاني • 02</span>
              <h2 className="section-heading">الفهم</h2>
              <p className="section-desc">افهم اللي قرأته وسمعته</p>
            </div>

            <div className="wu-cards-list">
              {understandingItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`activity-card wu-item-card ${
                    selectedCard === item.id ? 'active' : ''
                  }`}
                  onClick={() => handleCardClick(item)}
                >
                  <div className="activity-card-text">
                    <span className="wu-item-step">خطوة {idx + 1}</span>
                    <span className="activity-card-title">{item.title}</span>
                    <span className="activity-card-sub">{item.subtitle}</span>
                  </div>
                  <div className="activity-badge">{item.badge}</div>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="primary-btn wu-track-btn is-understanding"
              onClick={() => handleActionButton('understanding')}
            >
              ابدأ الفهم
            </button>
          </section>
        </div>
      </div>

      {/* زرار التالي في أسفل الصفحة */}
      <div className="wu-footer-bar">
        <span className="wu-footer-note">جاهز للخطوة اللي بعدها؟</span>
        <button type="button" className="secondary-btn wu-next-btn" onClick={onNext}>
          التالي ←
        </button>
      </div>
    </div>
  );
};

export default WritingAndUnderstanding;