import React, { useEffect, useRef, useState } from 'react';
const CATEGORIES = {
  hungry: {
    id: 'hungry',
    pillLabel: 'جعان',
    question: 'عايز تاكل إيه؟',
    audioPath: '/audio/categories/hungry.mp3',
    items: [
      { id: 'sandwich', title: 'ساندويتش', emoji: '🥪', audioPath: '/audio/sandwich.mp3' },
      { id: 'apple', title: 'تفاحة', emoji: '🍎', audioPath: '/audio/apple.mp3' },
      { id: 'cookies', title: 'بسكوت', emoji: '🍪', audioPath: '/audio/cookies.mp3' },
      { id: 'rice', title: 'أرز', emoji: '🍚', audioPath: '/audio/rice.mp3' },
    ],
  },
  thirsty: {
    id: 'thirsty',
    pillLabel: 'عطشان',
    question: 'عايز تشرب إيه؟',
    audioPath: '/audio/categories/thirsty.mp3',
    items: [
      { id: 'juice', title: 'عصير', emoji: '🧃', audioPath: '/audio/juice.mp3' },
      { id: 'water', title: 'مياة', emoji: '🥛', audioPath: '/audio/water.mp3' },
      { id: 'tea', title: 'شاي', emoji: '🍵', audioPath: '/audio/tea.mp3' },
      { id: 'milk', title: 'لبن', emoji: '🥛', audioPath: '/audio/milk.mp3' },
    ],
  },
  hug: {
    id: 'hug',
    pillLabel: 'عايز حضن',
    question: 'مين تحب يحضنك؟',
    audioPath: '/audio/categories/hug.mp3',
    items: [
      { id: 'dad', title: 'بابا', emoji: '👨', audioPath: '/audio/dad.mp3' },
      { id: 'mom', title: 'ماما', emoji: '👩', audioPath: '/audio/mom.mp3' },
      { id: 'sister', title: 'أختك', emoji: '👧', audioPath: '/audio/sister.mp3' },
      { id: 'brother', title: 'أخوك', emoji: '👦', audioPath: '/audio/brother.mp3' },
    ],
  },
  play: {
    id: 'play',
    pillLabel: 'عايز ألعب',
    question: 'تحب تلعب إيه؟',
    audioPath: '/audio/categories/play.mp3',
    items: [
      { id: 'colors', title: 'ألوان', emoji: '🖍️', audioPath: '/audio/colors.mp3' },
      { id: 'ball', title: 'كورة', emoji: '⚽', audioPath: '/audio/ball.mp3' },
      { id: 'story', title: 'حكاية', emoji: '📖', audioPath: '/audio/story.mp3' },
      { id: 'blocks', title: 'مكعبات', emoji: '🧱', audioPath: '/audio/blocks.mp3' },
    ],
  },
};

const MAIN_MENU = [
  { key: 'hungry', label: 'جعان', icon: '🍽️' },
  { key: 'thirsty', label: 'عطشان', icon: '💧' },
  { key: 'play', label: 'عايز ألعب', icon: '⚽' },
  { key: 'hug', label: 'عايز حضن', icon: '🤗' },
];

const Speak = ({ onBack, onNext, onEarnStars }) => {
  const [activeCategory, setActiveCategory] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [arabicVoice, setArabicVoice] = useState(null);
  const [awardedItems, setAwardedItems] = useState({});
  const audioRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      const foundAr = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));
      if (foundAr) {
        setArabicVoice(foundAr);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.onvoiceschanged = null;
      }
    };
  }, []);

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const speakOrPlay = (text, audioPath) => {
    stopAllAudio();

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const voices = window.speechSynthesis.getVoices();
      const chosenVoice =
        arabicVoice || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('ar'));

      if (chosenVoice && text) {
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang || 'ar-SA';
        utterance.rate = 0.92;
        window.speechSynthesis.speak(utterance);
        return;
      }
    }

    if (audioPath) {
      try {
        const sound = new Audio(audioPath);
        audioRef.current = sound;
        sound.play().catch(() => {});
      } catch {}
    }
  };

  const handleOpenCategory = (key) => {
    setActiveCategory(key);
    setSelectedItem(null);
    const cat = CATEGORIES[key];
    if (cat) {
      speakOrPlay(`${cat.pillLabel}، ${cat.question}`, cat.audioPath);
    }
  };

  const handleSelectItem = (item) => {
    setSelectedItem(item);
    speakOrPlay(item.title, item.audioPath);

    if (!awardedItems[item.id]) {
      setAwardedItems((prev) => ({
        ...prev,
        [item.id]: true,
      }));
      if (onEarnStars) {
        onEarnStars(5, null);
      }
    }
  };

  return (
    <div dir="rtl" className="mobile-container sp-page">
      <div className="sp-content-wrap">
        {/* الهيدر */}
        <div className="page-header sp-header">
          <button
            type="button"
            className="back-btn"
            onClick={() => {
              stopAllAudio();
              if (activeCategory) {
                setActiveCategory(null);
                setSelectedItem(null);
              } else if (onBack) {
                onBack();
              }
            }}
          >
            ← رجوع
          </button>
          <span className="sp-top-tag">
            {activeCategory ? CATEGORIES[activeCategory].pillLabel : 'أتكلم'}
          </span>
        </div>

        {/* الشاشة الرئيسية: أتكلم */}
        {!activeCategory ? (
          <div className="sp-main-view">
            <h1 className="page-title sp-main-title">أتكلم</h1>
            <p className="page-subtitle sp-subtitle">اختار اللي حاسس بيه دلوقتي</p>

            <div className="speak-menu-list sp-menu-grid">
              {MAIN_MENU.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  className="speak-menu-btn sp-menu-card"
                  onClick={() => handleOpenCategory(opt.key)}
                >
                  <span className="speak-menu-label">{opt.label}</span>
                  <span className="speak-menu-icon">{opt.icon}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* الشاشة الفرعية: جعان / عطشان / عايز حضن / عايز ألعب */
          <div className="sp-sub-view">
            <div className="category-pill-bar sp-pill-bar">
              <button
                type="button"
                className="small-back-circle"
                onClick={() => {
                  stopAllAudio();
                  setActiveCategory(null);
                  setSelectedItem(null);
                }}
                aria-label="رجوع للقائمة"
              >
                &lt;
              </button>
              <span className="category-pill">{CATEGORIES[activeCategory].pillLabel}</span>
            </div>

            <h2 className="section-heading sp-question-heading">
              {CATEGORIES[activeCategory].question}
            </h2>

            <div className="speak-grid sp-items-grid">
              {CATEGORIES[activeCategory].items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`speak-card sp-item-card ${selectedItem?.id === item.id ? 'selected' : ''}`}
                  onClick={() => handleSelectItem(item)}
                >
                  <span className="sound-badge" title="اسمع الكلمة">
                    🔊
                  </span>
                  <div className="speak-card-media">{item.emoji}</div>
                  <span className="speak-card-title">{item.title}</span>
                </button>
              ))}
            </div>

            {selectedItem && (
              <div className="feedback-msg feedback-success sp-feedback">
                اخترت: {selectedItem.title} 🌟
              </div>
            )}

            <p className="speak-footer-hint">دوس على اللي عايزه عشان تسمعه</p>
          </div>
        )}
      </div>

      {/* زرار التالي في أسفل الصفحة */}
      {onNext && (
        <div className="sp-footer-bar">
          <button
            type="button"
            className="primary-btn sp-next-btn"
            onClick={() => {
              stopAllAudio();
              onNext();
            }}
          >
            التالي ←
          </button>
        </div>
      )}
    </div>
  );
};

export default Speak;