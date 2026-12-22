import React, { useState } from 'react';

const STORIES = [
  {
    id: 'park',
    levelLabel: 'المستوى 1 • هادئ ومباشر',
    badge: 'قصة قصيرة',
    title: 'يوم في الحديقة',
    storyText:
      'رحت الحديقة مع أصحابي. لعبنا كورة. وبعدين شربنا عصير وقعدنا تحت الشجرة.',
    questionText: 'عملنا إيه في الحديقة؟',
    correctId: 'played',
    correctFeedback: 'برافو! في الحديقة لعبنا كورة.',
    tryAgainFeedback: 'قريب جداً، جرّب تاني بهدوء.',
    choices: [
      { id: 'studied', label: 'ذاكرنا', emoji: '📚' },
      { id: 'played', label: 'لعبنا كورة', emoji: '⚽' },
    ],
  },
  {
    id: 'bedtime',
    levelLabel: 'المستوى 1 • روتين يومي',
    badge: 'قصة قصيرة',
    title: 'قبل النوم',
    storyText:
      'خلصنا اللعب ورتبنا ألعابنا. غسلنا وشنا وإيدينا، وبعدين نمنا في السرير بهدوء.',
    questionText: 'عملنا إيه قبل النوم؟',
    correctId: 'tidied',
    correctFeedback: 'ممتاز! رتبنا ألعابنا ونمنا بهدوء.',
    tryAgainFeedback: 'معلش، نسمع القصة ونختار بهدوء.',
    choices: [
      { id: 'tidied', label: 'رتبنا الألعاب', emoji: '🧸' },
      { id: 'ran', label: 'جرينا في الشارع', emoji: '🏃' },
    ],
  },
  {
    id: 'calm-breath',
    levelLabel: 'المستوى 2 • خطوة بسيطة إضافية',
    badge: 'قصة قصيرة',
    title: 'لما الصوت يبقى عالي',
    storyText:
      'كان في صوت عالي حوالينا وحسينا بتوتر. خدنا نفس عميق وقعدنا في مكان هادي لحد ما ارتحنا.',
    questionText: 'إيه اللي ساعدنا نحس بالهدوء؟',
    correctId: 'breathe',
    correctFeedback: 'شاطر جداً! أخذ النفس العميق والمكان الهادي ساعدونا نرتاح.',
    tryAgainFeedback: 'جرّب مرة كمان، إيه اللي ريّحنا؟',
    choices: [
      { id: 'shout', label: 'نصرخ بصوت عالي', emoji: '📢' },
      { id: 'breathe', label: 'نفس عميق ومكان هادي', emoji: '🌿' },
    ],
  },
];

function CalmDown({ onBack, onNext, onEarnStars }) {
  const [storyIndex, setStoryIndex] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [awardedStories, setAwardedStories] = useState({});

  const currentStory = STORIES[storyIndex];

  const speakArabic = (text) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.88;
    window.speechSynthesis.speak(utterance);
  };

  const handleChoose = (choiceId) => {
    setSelectedChoice(choiceId);
    if (choiceId === currentStory.correctId) {
      setStatusMessage(currentStory.correctFeedback);
      speakArabic(currentStory.correctFeedback);

      if (!awardedStories[currentStory.id]) {
        setAwardedStories((prev) => ({
          ...prev,
          [currentStory.id]: true,
        }));
        if (onEarnStars) {
          const achievementId =
            currentStory.id === 'calm-breath' ? 'solved-story' : null;
          onEarnStars(20, achievementId);
        }
      }
    } else {
      setStatusMessage(currentStory.tryAgainFeedback);
      speakArabic(currentStory.tryAgainFeedback);
    }
  };

  const handleSelectStory = (index) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStoryIndex(index);
    setSelectedChoice(null);
    setStatusMessage('');
  };

  return (
    <div dir="rtl" className="mobile-container calm-page">
      <div className="calm-shell">
        <div className="page-header calm-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="calm-top-tag">نتعلم الهدوء</span>
        </div>

        <div className="calm-hero">
          <h2 className="page-title calm-main-title">نتعلم الهدوء</h2>
          <p className="page-subtitle calm-subtitle">اسمع القصة، وبعدين جاوب</p>
        </div>

        <div className="calm-desktop-body">
          <aside className="calm-sidebar">
            <div className="calm-story-switcher">
              {STORIES.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`calm-tab-btn ${index === storyIndex ? 'is-active' : ''}`}
                  onClick={() => handleSelectStory(index)}
                >
                  قصة {index + 1}
                </button>
              ))}
            </div>

            <p className="calm-level-hint">{currentStory.levelLabel}</p>

            <div className="calm-reward-strip">
              <span>⭐ +20 نجمة لإنجازاتك</span>
              <span>برافو شطور</span>
            </div>

            {onNext && (
              <div className="calm-sidebar-next-wrap">
                <button
                  type="button"
                  className="primary-btn calm-next-btn"
                  onClick={onNext}
                >
                  التالي ←
                </button>
              </div>
            )}
          </aside>

          <main className="calm-main-stage">
            <div className="calm-card calm-story-card">
              <div className="calm-story-header">
                <span className="calm-story-badge">{currentStory.badge}</span>
                <h3 className="calm-story-title">{currentStory.title}</h3>
              </div>

              <p className="calm-story-text">{currentStory.storyText}</p>

              <button
                type="button"
                className="primary-btn calm-audio-btn"
                onClick={() => speakArabic(currentStory.storyText)}
              >
                🔊 اسمع القصة
              </button>
            </div>

            <div className="calm-card calm-question-card">
              <div className="calm-question-top">
                <h3 className="calm-question-title">{currentStory.questionText}</h3>

                <button
                  type="button"
                  className="calm-question-audio-btn"
                  onClick={() => speakArabic(currentStory.questionText)}
                >
                  🔊 اسمع السؤال
                </button>
              </div>

              <div className="calm-choices-grid">
                {currentStory.choices.map((choice) => {
                  const isSelected = selectedChoice === choice.id;
                  const isCorrectChoice =
                    isSelected && choice.id === currentStory.correctId;

                  return (
                    <button
                      key={choice.id}
                      type="button"
                      className={`calm-choice-btn ${isSelected ? 'is-selected' : ''} ${
                        isCorrectChoice ? 'is-correct' : ''
                      }`}
                      onClick={() => handleChoose(choice.id)}
                    >
                      <div className="calm-choice-thumb">{choice.emoji}</div>
                      <span>{choice.label}</span>
                    </button>
                  );
                })}
              </div>

              {statusMessage && <p className="calm-feedback">{statusMessage}</p>}

              {storyIndex < STORIES.length - 1 && (
                <button
                  type="button"
                  className="calm-next-story-btn"
                  onClick={() => handleSelectStory(storyIndex + 1)}
                >
                  قصة تانية ←
                </button>
              )}
            </div>
          </main>
        </div>
      </div>

      {onNext && (
        <div className="calm-mobile-footer">
          <button
            type="button"
            className="primary-btn calm-next-btn"
            onClick={onNext}
          >
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
}

export default CalmDown;