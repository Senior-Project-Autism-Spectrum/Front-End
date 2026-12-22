import React, { useEffect, useRef, useState } from 'react';
import { speakArabic } from '../../speech';

const ARABIC_LETTERS = [
  { char: 'أ', name: 'الألف' },
  { char: 'ب', name: 'الباء' },
  { char: 'ت', name: 'التاء' },
  { char: 'ث', name: 'الثاء' },
  { char: 'ج', name: 'الجيم' },
  { char: 'ح', name: 'الحاء' },
  { char: 'خ', name: 'الخاء' },
  { char: 'د', name: 'الدال' },
  { char: 'ذ', name: 'الذال' },
  { char: 'ر', name: 'الراء' },
  { char: 'ز', name: 'الزاي' },
  { char: 'س', name: 'السين' },
  { char: 'ش', name: 'الشين' },
  { char: 'ص', name: 'الصاد' },
  { char: 'ض', name: 'الضاد' },
  { char: 'ط', name: 'الطاء' },
  { char: 'ظ', name: 'الظاء' },
  { char: 'ع', name: 'العين' },
  { char: 'غ', name: 'الغين' },
  { char: 'ف', name: 'الفاء' },
  { char: 'ق', name: 'القاف' },
  { char: 'ك', name: 'الكاف' },
  { char: 'ل', name: 'اللام' },
  { char: 'م', name: 'الميم' },
  { char: 'ن', name: 'النون' },
  { char: 'هـ', name: 'الهاء' },
  { char: 'و', name: 'الواو' },
  { char: 'ي', name: 'الياء' },
];

const WORD_ROUNDS = [
  {
    id: 'asad',
    label: 'أسد',
    letters: [
      { id: 'w1-1', char: 'د' },
      { id: 'w1-2', char: 'أ' },
      { id: 'w1-3', char: 'س' },
    ],
    correct: 'أسد',
  },
  {
    id: 'batta',
    label: 'بطة',
    letters: [
      { id: 'w2-1', char: 'ط' },
      { id: 'w2-2', char: 'ب' },
      { id: 'w2-3', char: 'ة' },
    ],
    correct: 'بطة',
  },
  {
    id: 'kitab',
    label: 'كتاب',
    letters: [
      { id: 'w3-1', char: 'ا' },
      { id: 'w3-2', char: 'ك' },
      { id: 'w3-3', char: 'ب' },
      { id: 'w3-4', char: 'ت' },
    ],
    correct: 'كتاب',
  },
  {
    id: 'qalam',
    label: 'قلم',
    letters: [
      { id: 'w4-1', char: 'ل' },
      { id: 'w4-2', char: 'ق' },
      { id: 'w4-3', char: 'م' },
    ],
    correct: 'قلم',
  },
  {
    id: 'shams',
    label: 'شمس',
    letters: [
      { id: 'w5-1', char: 'م' },
      { id: 'w5-2', char: 'ش' },
      { id: 'w5-3', char: 'س' },
    ],
    correct: 'شمس',
  },
  {
    id: 'najma',
    label: 'نجمة',
    letters: [
      { id: 'w6-1', char: 'م' },
      { id: 'w6-2', char: 'ن' },
      { id: 'w6-3', char: 'ة' },
      { id: 'w6-4', char: 'ج' },
    ],
    correct: 'نجمة',
  },
  {
    id: 'tuffaha',
    label: 'تفاحة',
    letters: [
      { id: 'w7-1', char: 'ا' },
      { id: 'w7-2', char: 'ت' },
      { id: 'w7-3', char: 'ح' },
      { id: 'w7-4', char: 'ف' },
      { id: 'w7-5', char: 'ة' },
    ],
    correct: 'تفاحة',
  },
  {
    id: 'warda',
    label: 'وردة',
    letters: [
      { id: 'w8-1', char: 'ر' },
      { id: 'w8-2', char: 'و' },
      { id: 'w8-3', char: 'ة' },
      { id: 'w8-4', char: 'د' },
    ],
    correct: 'وردة',
  },
  {
    id: 'madrasa',
    label: 'مدرسة',
    letters: [
      { id: 'w9-1', char: 'ر' },
      { id: 'w9-2', char: 'م' },
      { id: 'w9-3', char: 'ة' },
      { id: 'w9-4', char: 'د' },
      { id: 'w9-5', char: 'س' },
    ],
    correct: 'مدرسة',
  },
  {
    id: 'qamar',
    label: 'قمر',
    letters: [
      { id: 'w10-1', char: 'م' },
      { id: 'w10-2', char: 'ق' },
      { id: 'w10-3', char: 'ر' },
    ],
    correct: 'قمر',
  },
];

const SENTENCE_QUESTIONS = [
  {
    id: 's1',
    sentence: 'الولد يشرب ...',
    correct: 'الماء',
    options: ['الماء', 'الكتاب'],
    successMsg: 'ممتاز! الولد يشرب الماء، مش الكتاب 👏',
  },
  {
    id: 's2',
    sentence: 'البنت تلعب بـ ...',
    correct: 'الكرة',
    options: ['الكرة', 'الشوربة'],
    successMsg: 'برافو! البنت تلعب بالكرة، مش الشوربة 🌟',
  },
  {
    id: 's3',
    sentence: 'القطة تنام في ...',
    correct: 'السرير',
    options: ['السرير', 'الثلاجة'],
    successMsg: 'شاطر! القطة تنام في السرير، مش الثلاجة 🐱',
  },
  {
    id: 's4',
    sentence: 'الطفل يقرأ ...',
    correct: 'قصة',
    options: ['قصة', 'حذاء'],
    successMsg: 'رائع! الطفل يقرأ قصة، مش حذاء 📖',
  },
  {
    id: 's5',
    sentence: 'الأم تطبخ ...',
    correct: 'الطعام',
    options: ['الطعام', 'لعبة'],
    successMsg: 'جميل جداً! الأم تطبخ الطعام، مش لعبة 🍲',
  },
  {
    id: 's6',
    sentence: 'العصفور يطير في ...',
    correct: 'السماء',
    options: ['السماء', 'البحر'],
    successMsg: 'ممتاز! العصفور يطير في السماء، مش البحر 🐦',
  },
  {
    id: 's7',
    sentence: 'الولد يغسل يديه بـ ...',
    correct: 'الماء والصابون',
    options: ['الماء والصابون', 'الألوان'],
    successMsg: 'شاطر! الولد يغسل يديه بالماء والصابون، مش الألوان 🧼',
  },
  {
    id: 's8',
    sentence: 'البنت ترسم على ...',
    correct: 'الورقة',
    options: ['الورقة', 'البطيخة'],
    successMsg: 'برافو! البنت ترسم على الورقة، مش البطيخة 🎨',
  },
  {
    id: 's9',
    sentence: 'الكلب يجري في ...',
    correct: 'الحديقة',
    options: ['الحديقة', 'كوب اللبن'],
    successMsg: 'ممتاز! الكلب يجري في الحديقة، مش كوب اللبن 🐕',
  },
  {
    id: 's10',
    sentence: 'الطفل يلبس ...',
    correct: 'الحذاء',
    options: ['الحذاء', 'الشمس'],
    successMsg: 'رائع! الطفل يلبس الحذاء، مش الشمس 👟',
  },
];

const QUICK_QUESTIONS = [
  {
    id: 'q-alif',
    question: 'إيه الكلمة اللي بتبدأ بحرف الألف (أ)؟',
    correct: 'أسد',
    options: ['أسد', 'قلم'],
    successMsg: 'صح! كلمة (أسد) تبدأ بحرف الألف 🌟',
  },
  {
    id: 'q-baa',
    question: 'إيه الكلمة اللي بتبدأ بحرف الباء (ب)؟',
    correct: 'بطة',
    options: ['بطة', 'تاج'],
    successMsg: 'ممتاز! كلمة (بطة) تبدأ بحرف الباء 🦆',
  },
  {
    id: 'q-jeem',
    question: 'إيه الكلمة اللي بتبدأ بحرف الجيم (ج)؟',
    correct: 'جمل',
    options: ['جمل', 'نجم'],
    successMsg: 'برافو! كلمة (جمل) تبدأ بحرف الجيم 🐪',
  },
  {
    id: 'q-waw',
    question: 'إيه الكلمة اللي بتبدأ بحرف الواو (و)؟',
    correct: 'وردة',
    options: ['وردة', 'باب'],
    successMsg: 'شاطر جداً! كلمة (وردة) تبدأ بحرف الواو 🌸',
  },
  {
    id: 'q-meem',
    question: 'إيه الكلمة اللي بتبدأ بحرف الميم (م)؟',
    correct: 'موز',
    options: ['موز', 'شمس'],
    successMsg: 'رائع! كلمة (موز) تبدأ بحرف الميم 🍌',
  },
  {
    id: 'q-seen',
    question: 'إيه الكلمة اللي بتبدأ بحرف السين (س)؟',
    correct: 'سمكة',
    options: ['سمكة', 'قمر'],
    successMsg: 'ممتاز! كلمة (سمكة) تبدأ بحرف السين 🐟',
  },
  {
    id: 'q-taa',
    question: 'إيه الكلمة اللي بتبدأ بحرف التاء (ت)؟',
    correct: 'تفاحة',
    options: ['تفاحة', 'كتاب'],
    successMsg: 'برافو! كلمة (تفاحة) تبدأ بحرف التاء 🍎',
  },
  {
    id: 'q-noon',
    question: 'إيه الكلمة اللي بتبدأ بحرف النون (ن)؟',
    correct: 'نجمة',
    options: ['نجمة', 'وردة'],
    successMsg: 'شاطر جداً! كلمة (نجمة) تبدأ بحرف النون ⭐',
  },
  {
    id: 'q-kaaf',
    question: 'إيه الكلمة اللي بتبدأ بحرف الكاف (ك)؟',
    correct: 'كتاب',
    options: ['كتاب', 'بطة'],
    successMsg: 'ممتاز! كلمة (كتاب) تبدأ بحرف الكاف 📚',
  },
  {
    id: 'q-qaaf',
    question: 'إيه الكلمة اللي بتبدأ بحرف القاف (ق)؟',
    correct: 'قمر',
    options: ['قمر', 'جمل'],
    successMsg: 'رائع! كلمة (قمر) تبدأ بحرف القاف 🌙',
  },
];

const LETTER_FONT = 'bold 115px "Tahoma", "Arial", sans-serif';

const WritingActivities = ({ onBack, onNext, initialActivity, onEarnStars }) => {
  const traceRef = useRef(null);
  const letterRef = useRef(null);
  const wordRef = useRef(null);
  const sentenceRef = useRef(null);
  const quickRef = useRef(null);
  const [awardedParts, setAwardedParts] = useState({});

  const awardOnce = (partKey, amount, achievementId = null) => {
    if (awardedParts[partKey]) return;
    setAwardedParts((prev) => ({
      ...prev,
      [partKey]: true,
    }));
    if (onEarnStars) {
      onEarnStars(amount, achievementId);
    }
  };

  const [letterIndex, setLetterIndex] = useState(0);
  const [similarityScore, setSimilarityScore] = useState(null);
  const canvasRef = useRef(null);
  const targetMaskRef = useRef(null);
  const userStrokeCanvasRef = useRef(null);
  const isDrawingRef = useRef(false);

  const currentLetter = ARABIC_LETTERS[letterIndex];
  const nextLetter = ARABIC_LETTERS[(letterIndex + 1) % ARABIC_LETTERS.length];

  const setupLetterCanvases = (canvas, letterObj) => {
    if (!canvas) return;
    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2 + 12;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, width, height);
    ctx.save();
    ctx.strokeStyle = '#3B627E';
    ctx.fillStyle = 'rgba(59, 98, 126, 0.14)';
    ctx.lineWidth = 3;
    ctx.setLineDash([6, 6]);
    ctx.font = LETTER_FONT;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeText(letterObj.char, centerX, centerY);
    ctx.fillText(letterObj.char, centerX, centerY);
    ctx.restore();

    const targetCanvas = document.createElement('canvas');
    targetCanvas.width = width;
    targetCanvas.height = height;
    const tCtx = targetCanvas.getContext('2d');
    tCtx.font = LETTER_FONT;
    tCtx.textAlign = 'center';
    tCtx.textBaseline = 'middle';
    tCtx.fillStyle = '#000000';
    tCtx.strokeStyle = '#000000';
    tCtx.lineWidth = 18;
    tCtx.lineJoin = 'round';
    tCtx.strokeText(letterObj.char, centerX, centerY);
    tCtx.fillText(letterObj.char, centerX, centerY);
    targetMaskRef.current = tCtx.getImageData(0, 0, width, height).data;

    const userCanvas = document.createElement('canvas');
    userCanvas.width = width;
    userCanvas.height = height;
    const uCtx = userCanvas.getContext('2d');
    uCtx.strokeStyle = '#000000';
    uCtx.lineWidth = 11;
    uCtx.lineCap = 'round';
    uCtx.lineJoin = 'round';
    userStrokeCanvasRef.current = userCanvas;
  };

  const syncAndDrawLetter = (letterObj) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const targetWidth = Math.max(260, Math.round(rect.width || canvas.offsetWidth || 300));
    const targetHeight = Math.max(170, Math.round(rect.height || 190));

    if (canvas.width !== targetWidth) canvas.width = targetWidth;
    if (canvas.height !== targetHeight) canvas.height = targetHeight;

    setupLetterCanvases(canvas, letterObj);
  };

  useEffect(() => {
    syncAndDrawLetter(currentLetter);

    const handleResize = () => {
      setSimilarityScore(null);
      syncAndDrawLetter(currentLetter);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [letterIndex]);

  useEffect(() => {
    const mapRefs = {
      'trace-letter': letterRef,
      'build-word': wordRef,
      'understand-sentence': sentenceRef,
      'quick-questions': quickRef,
    };
    const targetEl = mapRefs[initialActivity]?.current;
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [initialActivity]);

  const getPointerPos = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches && e.touches.length ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches.length ? e.touches[0].clientY : e.clientY;
    const scaleX = rect.width ? canvas.width / rect.width : 1;
    const scaleY = rect.height ? canvas.height / rect.height : 1;
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY,
    };
  };

  const calculateOptimisticSimilarity = () => {
    const targetData = targetMaskRef.current;
    const userCanvas = userStrokeCanvasRef.current;
    if (!targetData || !userCanvas) return 0;

    const { width, height } = userCanvas;
    const userData = userCanvas.getContext('2d').getImageData(0, 0, width, height).data;

    let targetPixels = 0;
    let coveredTargetPixels = 0;
    let userPixels = 0;
    let onTargetUserPixels = 0;

    for (let i = 3; i < targetData.length; i += 8) {
      const isTarget = targetData[i] > 50;
      const isUser = userData[i] > 50;

      if (isTarget) {
        targetPixels += 1;
        if (isUser) coveredTargetPixels += 1;
      }
      if (isUser) {
        userPixels += 1;
        if (isTarget) onTargetUserPixels += 1;
      }
    }

    if (targetPixels === 0 || userPixels === 0) return 0;

    const coverage = Math.min(1, (coveredTargetPixels / targetPixels) * 1.18);
    const precision = Math.min(1, (onTargetUserPixels / userPixels) * 1.35 + 0.25);

    const blended = coverage * 0.55 + precision * 0.45;
    const score = Math.round(58 + blended * 40);

    return Math.max(58, Math.min(98, score));
  };

  const getEncouragementText = (letterChar, score) => {
    if (score >= 90) {
      return `نسبة الشبه لحرف (${letterChar}) هي ${score}% — ممتاز جداً، كأنك كاتبها صح كطفل بطل 🌟`;
    }
    if (score >= 70) {
      return `نسبة الشبه لحرف (${letterChar}) هي ${score}% — شاطر جداً، كمل باقي الحرف أو النقط ✨`;
    }
    return `نسبة الشبه ${score}% — بداية حلوة، حاول تقرّب خطك من الحرف ودوس جرّب تاني`;
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const userCanvas = userStrokeCanvasRef.current;
    if (!canvas || !userCanvas) return;
    const pos = getPointerPos(e);
    isDrawingRef.current = true;
    const ctx = canvas.getContext('2d');
    ctx.strokeStyle = '#E6B83A';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
    ctx.stroke();
    const uCtx = userCanvas.getContext('2d');
    uCtx.beginPath();
    uCtx.moveTo(pos.x, pos.y);
    uCtx.lineTo(pos.x + 0.1, pos.y + 0.1);
    uCtx.stroke();
  };

  const drawMove = (e) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const userCanvas = userStrokeCanvasRef.current;
    if (!canvas || !userCanvas) return;

    const pos = getPointerPos(e);

    const ctx = canvas.getContext('2d');
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    const uCtx = userCanvas.getContext('2d');
    uCtx.lineTo(pos.x, pos.y);
    uCtx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;

    const score = calculateOptimisticSimilarity();
    setSimilarityScore(score);

    if (score >= 55) {
      awardOnce(`trace-${currentLetter.char}`, 5, 'write-understand');
    }
  };

  const handleResetTrace = () => {
    setSimilarityScore(null);
    setupLetterCanvases(canvasRef.current, currentLetter);
  };

  const handleNextLetter = () => {
    setSimilarityScore(null);
    setLetterIndex((prev) => (prev + 1) % ARABIC_LETTERS.length);
  };

  const [wordIndex, setWordIndex] = useState(0);
  const [pickedLetters, setPickedLetters] = useState([]);

  const currentWordRound = WORD_ROUNDS[wordIndex];

  const handlePickLetter = (item) => {
    if (pickedLetters.length >= currentWordRound.letters.length) return;
    if (pickedLetters.some((p) => p.id === item.id)) return;

    speakArabic(item.char);

    const nextPicked = [...pickedLetters, item];
    setPickedLetters(nextPicked);

    if (nextPicked.length === currentWordRound.letters.length) {
      const nextWord = nextPicked.map((p) => p.char).join('');
      if (nextWord === currentWordRound.correct) {
        awardOnce(`word-${currentWordRound.id}`, 10, 'write-understand');
        speakArabic(`ممتاز، ${currentWordRound.correct}`);
      }
    }
  };

  const handleResetWord = () => {
    setPickedLetters([]);
  };

  const handleNextWordRound = () => {
    setWordIndex((prev) => (prev + 1) % WORD_ROUNDS.length);
    setPickedLetters([]);
  };

  const formedWord = pickedLetters.map((p) => p.char).join('');
  const isWordComplete = pickedLetters.length === currentWordRound.letters.length;
  const isWordCorrect = formedWord === currentWordRound.correct;

  const [sentenceIndex, setSentenceIndex] = useState(0);
  const currentSentenceObj = SENTENCE_QUESTIONS[sentenceIndex];
  const [selectedMeaning, setSelectedMeaning] = useState(null);

  const handleNextSentence = () => {
    setSentenceIndex((prev) => (prev + 1) % SENTENCE_QUESTIONS.length);
    setSelectedMeaning(null);
  };

  const handleSelectMeaning = (opt) => {
    setSelectedMeaning(opt);
    speakArabic(opt);
    if (opt === currentSentenceObj.correct) {
      awardOnce(`sentence-${currentSentenceObj.id}`, 5, 'write-understand');
    }
  };

  const [quickIndex, setQuickIndex] = useState(0);
  const currentQuickObj = QUICK_QUESTIONS[quickIndex];
  const [selectedQuick, setSelectedQuick] = useState(null);
  const [checkedQuick, setCheckedQuick] = useState(false);

  const handleNextQuick = () => {
    setQuickIndex((prev) => (prev + 1) % QUICK_QUESTIONS.length);
    setSelectedQuick(null);
    setCheckedQuick(false);
  };

  const handleCheckQuick = () => {
    setCheckedQuick(true);
    if (selectedQuick === currentQuickObj.correct) {
      awardOnce(`quick-${currentQuickObj.id}`, 10, 'write-understand');
      speakArabic('إجابة صحيحة');
    }
  };

  const isTraceEncouraging = similarityScore !== null && similarityScore >= 70;

  return (
    <div dir="rtl" className="mobile-container wa-page" ref={traceRef}>
      <div className="wa-content-wrap">
        <div className="page-header wa-header">
          <button type="button" className="back-btn" onClick={onBack}>
            ← رجوع
          </button>
          <span className="wa-top-tag">أنشطة الكتابة والفهم</span>
        </div>

        <div className="wa-hero">
          <h1 className="page-title wa-main-title">أنشطة الكتابة والفهم</h1>
          <p className="wa-hero-sub">
            تدرّب على رسم الحروف، تكوين الكلمات، وفهم الجمل والأسئلة بأسلوب مرتب ومريح
          </p>
        </div>

        <div className="wa-studio-grid">
          <div
            ref={letterRef}
            className={`activity-box wa-panel wa-trace-panel ${
              initialActivity === 'trace-letter' ? 'highlighted' : ''
            }`}
          >
            <div className="wa-panel-top">
              <div className="activity-num-header">
                <span className="activity-num-badge">1</span>
                <h2 className="section-heading" style={{ marginBottom: 0 }}>تتبع الحروف</h2>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => speakArabic(currentLetter.name)}
                >
                  🔊 اسمع
                </button>
              </div>
              <span className="wa-step-tag">
                {letterIndex + 1} / {ARABIC_LETTERS.length}
              </span>
            </div>

            <p className="section-desc">اكتب الحرف بإصبعك خطوة بخطوة</p>

            <div className="wa-letter-meta-bar">
              <span className="page-subtitle" style={{ marginBottom: 0, fontWeight: 'bold' }}>
                الحرف: ({currentLetter.char}) • {currentLetter.name} ({letterIndex + 1} من{' '}
                {ARABIC_LETTERS.length})
              </span>

              {similarityScore !== null && (
                <span
                  className={`wa-score-chip ${isTraceEncouraging ? 'is-good' : 'is-try'}`}
                >
                  نسبة الشبه: {similarityScore}%
                </span>
              )}
            </div>

            <canvas
              ref={canvasRef}
              className="trace-canvas"
              onMouseDown={startDrawing}
              onMouseMove={drawMove}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={drawMove}
              onTouchEnd={stopDrawing}
            />

            {similarityScore !== null && (
              <div
                className={`feedback-msg ${isTraceEncouraging ? 'feedback-success' : 'feedback-error'}`}
                style={{ marginTop: '10px' }}
              >
                {getEncouragementText(currentLetter.char, similarityScore)}
              </div>
            )}

            <div className="wa-actions-center">
              <button type="button" className="mini-btn" onClick={handleResetTrace}>
                جرّب تاني
              </button>
              <button type="button" className="mini-btn" onClick={handleNextLetter}>
                التالي: حرف ({nextLetter.char}) ←
              </button>
            </div>
          </div>

          <div
            ref={wordRef}
            className={`activity-box wa-panel wa-word-panel ${
              initialActivity === 'build-word' ? 'highlighted' : ''
            }`}
          >
            <div className="wa-panel-top">
              <div className="activity-num-header">
                <span className="activity-num-badge">2</span>
                <h2 className="section-heading" style={{ marginBottom: 0 }}>تركيب الكلمة</h2>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => speakArabic(currentWordRound.correct)}
                >
                  🔊 اسمع الكلمة
                </button>
              </div>
              <span className="wa-step-tag">
                {wordIndex + 1} / {WORD_ROUNDS.length}
              </span>
            </div>

            <p className="section-desc">
              رتّب الحروف من اليمين للشمال عشان تكوّن الكلمة ({wordIndex + 1} من{' '}
              {WORD_ROUNDS.length})
            </p>

            <div className="wa-word-stage">
              <div className="wa-assembled-box">
                <div className="word-slots">
                  {currentWordRound.letters.map((_, idx) => (
                    <div
                      key={idx}
                      className={`word-slot ${pickedLetters[idx] ? 'filled' : ''}`}
                    >
                      {pickedLetters[idx]?.char || ''}
                    </div>
                  ))}
                </div>
              </div>

              <div className="letters-pool">
                {currentWordRound.letters.map((item) => {
                  const isUsed = pickedLetters.some((p) => p.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className="letter-tile"
                      disabled={isUsed}
                      onClick={() => handlePickLetter(item)}
                    >
                      {item.char}
                    </button>
                  );
                })}
              </div>
            </div>

            {isWordComplete && (
              <div
                className={`feedback-msg ${isWordCorrect ? 'feedback-success' : 'feedback-error'}`}
              >
                {isWordCorrect
                  ? `ممتاز! كوّنت كلمة (${currentWordRound.correct}) صح 🌟`
                  : 'الترتيب محتاج يتظبط، دوس جرّب تاني'}
              </div>
            )}

            <div className="wa-actions-center">
              <button type="button" className="mini-btn" onClick={handleResetWord}>
                جرّب تاني
              </button>
              <button type="button" className="mini-btn" onClick={handleNextWordRound}>
                الكلمة التالية ←
              </button>
            </div>
          </div>

          <div
            ref={sentenceRef}
            className={`activity-box wa-panel wa-sentence-panel ${
              initialActivity === 'understand-sentence' ? 'highlighted' : ''
            }`}
          >
            <div className="wa-panel-top">
              <div className="activity-num-header">
                <span className="activity-num-badge">3</span>
                <h2 className="section-heading" style={{ marginBottom: 0 }}>أكمل الجملة</h2>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => speakArabic(currentSentenceObj.sentence)}
                >
                  🔊 اسمع الجملة
                </button>
              </div>
              <span className="wa-step-tag">
                {sentenceIndex + 1} / {SENTENCE_QUESTIONS.length}
              </span>
            </div>

            <p className="section-desc">
              اختار الكلمة اللي تكمل الجملة صح ({sentenceIndex + 1} من {SENTENCE_QUESTIONS.length})
            </p>

            <div className="wa-sentence-compact-wrap">
              <div className="sentence-box wa-sentence-box-compact">
                {currentSentenceObj.sentence}
              </div>

              <div className="wa-options-stack">
                {currentSentenceObj.options.map((opt) => (
                  <label
                    key={opt}
                    className={`radio-option ${selectedMeaning === opt ? 'selected' : ''}`}
                    onClick={() => handleSelectMeaning(opt)}
                  >
                    <input
                      type="radio"
                      name="sentenceMeaning"
                      checked={selectedMeaning === opt}
                      onChange={() => handleSelectMeaning(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            {selectedMeaning && (
              <div
                className={`feedback-msg ${
                  selectedMeaning === currentSentenceObj.correct
                    ? 'feedback-success'
                    : 'feedback-error'
                }`}
              >
                {selectedMeaning === currentSentenceObj.correct
                  ? currentSentenceObj.successMsg
                  : 'دي غريبة ومش منطقية، جرب الاختيار التاني'}
              </div>
            )}

            <div className="wa-actions-center">
              <button type="button" className="mini-btn" onClick={handleNextSentence}>
                الجملة التالية ←
              </button>
            </div>
          </div>

          <div
            ref={quickRef}
            className={`activity-box wa-panel wa-quick-panel ${
              initialActivity === 'quick-questions' ? 'highlighted' : ''
            }`}
          >
            <div className="wa-panel-top">
              <div className="activity-num-header">
                <span className="activity-num-badge">4</span>
                <h2 className="section-heading" style={{ marginBottom: 0 }}>أسئلة سريعة</h2>
                <button
                  type="button"
                  className="mini-btn"
                  onClick={() => speakArabic(currentQuickObj.question)}
                >
                  🔊 اسمع السؤال
                </button>
              </div>
              <span className="wa-step-tag">
                {quickIndex + 1} / {QUICK_QUESTIONS.length}
              </span>
            </div>

            <p className="section-desc">
              جاوب على أسئلة قصيرة عن الحروف ({quickIndex + 1} من {QUICK_QUESTIONS.length})
            </p>

            <p className="page-subtitle" style={{ marginBottom: '10px', fontWeight: 'bold' }}>
              {currentQuickObj.question}
            </p>

            <div className="quick-choices">
              {currentQuickObj.options.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={`choice-card-btn ${selectedQuick === choice ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedQuick(choice);
                    setCheckedQuick(false);
                    speakArabic(choice);
                  }}
                >
                  {choice}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="primary-btn wa-check-btn"
              onClick={handleCheckQuick}
              disabled={!selectedQuick}
            >
              تحقق من الإجابة
            </button>

            {checkedQuick && (
              <div
                className={`feedback-msg ${
                  selectedQuick === currentQuickObj.correct
                    ? 'feedback-success'
                    : 'feedback-error'
                }`}
              >
                {selectedQuick === currentQuickObj.correct
                  ? currentQuickObj.successMsg
                  : `مش بالظبط، جرب (${currentQuickObj.correct})`}
              </div>
            )}

            <div className="wa-actions-center">
              <button type="button" className="mini-btn" onClick={handleNextQuick}>
                السؤال التالي ←
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="wa-footer-bar">
        <span className="wa-footer-note">خلصت الأنشطة؟ انتقل لقسم التحدث</span>
        <button type="button" className="primary-btn wa-page-next-btn" onClick={onNext}>
          التالي ←
        </button>
      </div>
    </div>
  );
};

export default WritingActivities;