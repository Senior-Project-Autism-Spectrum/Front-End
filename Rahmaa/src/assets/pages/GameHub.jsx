import React from 'react';

const GameHub = ({ onBack, onSelectPatternGame, onSelectWritingUnderstanding }) => {
  return (
    <div dir="rtl" className="mobile-container game-hub-page">
      <aside className="game-hub-sidebar">
        <div className="game-hub-brand-badge" aria-hidden="true">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="12" r="3" />
            <line x1="12" y1="3" x2="12" y2="9" />
            <line x1="12" y1="15" x2="12" y2="21" />
            <line x1="3" y1="12" x2="9" y2="12" />
            <line x1="15" y1="12" x2="21" y2="12" />
          </svg>
        </div>

        <div className="game-hub-brand-name">تواصُل</div>
        <p className="game-hub-brand-tagline">
          خطوة بخطوة، بالسرعة اللي تناسب كل طفل
        </p>
        <p className="game-hub-brand-note">
          اختار النشاط المناسب للطفل وابدأوا بهدوء ومتعة.
        </p>
      </aside>

      <div className="game-hub-main">
        <div className="page-header game-hub-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="game-hub-top-tag">اختار لعبة جديدة</span>
        </div>

        <h1 className="page-title game-hub-main-title">اختار لعبة جديدة</h1>
        <p className="page-subtitle game-hub-subtitle">يلا نلعب! اختار لعبة</p>

        <div className="game-hub-list">
          {/* كارت صاحبتك: أعمل إيه ؟ */}
          <button
            type="button"
            className="game-hub-card is-purple"
            onClick={() => {}}
          >
            <span className="game-hub-arrow">←</span>
            <div className="game-hub-text">
              <span className="game-hub-title">أعمل إيه ؟</span>
              <span className="game-hub-sub">تمثيل وتخمين بالحركة</span>
            </div>
            <div className="game-hub-icon-box">😊</div>
          </button>

          {/* إيه اللي ناقص؟ -> يفتح PatternGame */}
          <button
            type="button"
            className="game-hub-card is-yellow"
            onClick={onSelectPatternGame}
          >
            <span className="game-hub-arrow">←</span>
            <div className="game-hub-text">
              <span className="game-hub-title">إيه اللي ناقص؟</span>
              <span className="game-hub-sub">دور على الشكل اللي مش موجود</span>
            </div>
            <div className="game-hub-icon-box">🔵 🟡 ▲</div>
          </button>

          {/* كتابه وفهم -> يفتح WritingAndUnderstanding */}
          <button
            type="button"
            className="game-hub-card is-green"
            onClick={onSelectWritingUnderstanding}
          >
            <span className="game-hub-arrow">←</span>
            <div className="game-hub-text">
              <span className="game-hub-title">كتابه وفهم</span>
              <span className="game-hub-sub">رتّب الصور واسمع الحكاية</span>
            </div>
            <div className="game-hub-icon-box">📝</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default GameHub;