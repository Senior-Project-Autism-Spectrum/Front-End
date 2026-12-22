// مشغل صوت عربي بسيط ومستقر لجميع المتصفحات

const AUDIO_MAP = {
  'الألف': '/audio/alif.mp3',
  'الباء': '/audio/baa.mp3',
  'التاء': '/audio/taa.mp3',
  'أسد': '/audio/asad.mp3',
  'بطة': '/audio/batta.mp3',
  'كتاب': '/audio/kitab.mp3',
};

let currentAudio = null;

function playGentleChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(523.25, ctx.currentTime); // نغمة C5 هادئة
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.35);
  } catch {
    // تجاهل أي خطأ صوتي في المتصفح
  }
}

export function speakArabic(text) {
  if (!text) return;

  try {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    const key = String(text).trim();
    const audioPath = AUDIO_MAP[key];

    if (audioPath) {
      const audio = new Audio(audioPath);
      currentAudio = audio;
      audio.play().catch(() => {
        playGentleChime();
      });
      return;
    }

    // لو مفيش ملف صوتي محدد للكلمة، نشغل نغمة هادئة مريحة بدون أخطاء
    playGentleChime();
  } catch {
    playGentleChime();
  }
}