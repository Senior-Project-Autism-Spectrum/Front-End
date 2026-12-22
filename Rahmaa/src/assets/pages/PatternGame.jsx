import React, { useState } from 'react';

const SHAPE_COLORS = {
  circle: '#E8B828',   // دايرة = أصفر
  square: '#2F5D8A',   // مربع = أزرق
  triangle: '#4B8B5C', // مثلث = أخضر
};

// في كل مرحلة: 2 مثلث أخضر، 2 دايرة صفراء، 2 مربع أزرق — متوزعين ومش مترتبين صفوف ورا بعض، والمجهول في النص
const STAGES = [
  {
    id: 1,
    items: [
      { shape: 'triangle', isMissing: false },
      { shape: 'circle', isMissing: false },
      { shape: 'triangle', isMissing: true },
      { shape: 'square', isMissing: false },
      { shape: 'circle', isMissing: false },
      { shape: 'square', isMissing: false },
    ],
    correctShape: 'triangle',
  },
  {
    id: 2,
    items: [
      { shape: 'square', isMissing: false },
      { shape: 'triangle', isMissing: false },
      { shape: 'circle', isMissing: true },
      { shape: 'triangle', isMissing: false },
      { shape: 'square', isMissing: false },
      { shape: 'circle', isMissing: false },
    ],
    correctShape: 'circle',
  },
  {
    id: 3,
    items: [
      { shape: 'circle', isMissing: false },
      { shape: 'triangle', isMissing: false },
      { shape: 'square', isMissing: true },
      { shape: 'circle', isMissing: false },
      { shape: 'triangle', isMissing: false },
      { shape: 'square', isMissing: false },
    ],
    correctShape: 'square',
  },
];

const OPTIONS = [
  { id: 'opt-triangle', shape: 'triangle' },
  { id: 'opt-circle', shape: 'circle' },
  { id: 'opt-square', shape: 'square' },
];

const ShapeToken = ({ shape, size = 44 }) => {
  const color = SHAPE_COLORS[shape] || '#2F5D8A';

  if (shape === 'triangle') {
    const half = size / 2;
    return (
      <span
        className="pattern-shape is-triangle"
        style={{
          width: 0,
          height: 0,
          borderLeft: `${half}px solid transparent`,
          borderRight: `${half}px solid transparent`,
          borderBottom: `${size}px solid ${color}`,
          backgroundColor: 'transparent',
          borderRadius: 0,
        }}
      />
    );
  }

  return (
    <span
      className={`pattern-shape is-${shape}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        backgroundColor: color,
      }}
    />
  );
};

const PatternGame = ({ onBack, onNext, onEarnStars }) => {
  const [stageIndex, setStageIndex] = useState(0);
  const [selectedShape, setSelectedShape] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [awardedStages, setAwardedStages] = useState({});

  const currentStage = STAGES[stageIndex];
  const isSolved = selectedShape === currentStage.correctShape;

  const handleSelectOption = (shape) => {
    setSelectedShape(shape);
    if (shape === currentStage.correctShape) {
      setFeedback('ممتاز! ده الشكل الناقص الصح.');
      if (!awardedStages[currentStage.id] && onEarnStars) {
        setAwardedStages((prev) => ({ ...prev, [currentStage.id]: true }));
        onEarnStars(10, 'pattern-game');
      }
    } else {
      setFeedback('مش ده الشكل الناقص، جرّب تاني.');
    }
  };

  const handleNewShape = () => {
    setSelectedShape(null);
    setFeedback('');
    setStageIndex((prev) => (prev + 1) % STAGES.length);
  };

  const handleNextClick = () => {
    if (onNext) {
      onNext();
    }
  };

  return (
    <div dir="rtl" className="mobile-container pattern-game-page">
      <div className="pattern-top-bar">
        <button type="button" className="back-btn" onClick={onBack}>
          ← رجوع
        </button>
        <span className="pattern-stage-badge">
          المرحلة {currentStage.id} من {STAGES.length}
        </span>
        <span className="pattern-page-tag">لعبة الأنماط</span>
      </div>

      <div className="pattern-game-layout">
        <div className="pattern-play-area">
          <h1 className="page-title pattern-title">كمّل الشكل الناقص</h1>
          <p className="page-subtitle pattern-subtitle">
            شوف الجزء الناقص في النمط واختار الشكل المناسب
          </p>

          <div className="pattern-strip-card">
            <div className="pattern-strip">
              {currentStage.items.map((item, idx) => {
                if (item.isMissing) {
                  if (selectedShape) {
                    return <ShapeToken key={idx} shape={selectedShape} size={44} />;
                  }
                  return (
                    <span
                      key={idx}
                      className="pattern-missing-slot"
                      style={{ width: '44px', height: '44px' }}
                    >
                      ؟
                    </span>
                  );
                }

                return <ShapeToken key={idx} shape={item.shape} size={44} />;
              })}
            </div>
          </div>

          <div className="pattern-choices-block">
            <div className="pattern-choices-label">اختار من هنا:</div>
            <div className="pattern-options-row">
              {OPTIONS.map((opt) => {
                const isActive = selectedShape === opt.shape;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    className={`pattern-option-btn ${isActive ? 'is-selected' : ''}`}
                    onClick={() => handleSelectOption(opt.shape)}
                  >
                    <ShapeToken shape={opt.shape} size={40} />
                  </button>
                );
              })}
            </div>
            {feedback && <p className="pattern-feedback">{feedback}</p>}
          </div>
        </div>

        <aside className="pattern-side-panel">
          <div className="pattern-brand-card">
            <div className="pattern-brand-name">تواصُل</div>
            <p className="pattern-brand-tagline">
              خطوة بخطوة، بالسرعة اللي تناسب كل طفل
            </p>
            <div className="pattern-stage-summary">
              المرحلة {currentStage.id} من {STAGES.length}
            </div>
          </div>

          <div className="pattern-controls">
            <button
              type="button"
              className="pattern-secondary-btn"
              onClick={handleNewShape}
            >
              العب تاني / شكل جديد ↻
            </button>
            <button
              type="button"
              className={`pattern-next-btn ${selectedShape ? 'is-ready' : ''}`}
              onClick={handleNextClick}
            >
              التالي ←
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PatternGame;