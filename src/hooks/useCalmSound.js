import { useEffect } from "react";

export const SOUNDS = [{ key: "waves", label: "أمواج" }, { key: "rain", label: "مطر" }, { key: "breeze", label: "نسيم" }];

// صوت هادي واطي بيتولّد بالكود (Web Audio) من غير ملفات. ما بيشتغلش غير لما on = true،
// و on بتتغيّر بس لما الطفل يدوس على المفتاح. لما يتقفل بيسكت في أقل من نص ثانية.
export function useCalmSound(on, kind) {
  useEffect(() => {
    if (!on) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    ctx.resume?.();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (kind === "rain") d[i] = w; else { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const filter = ctx.createBiquadFilter();
    if (kind === "rain") { filter.type = "highpass"; filter.frequency.value = 900; }
    else if (kind === "breeze") { filter.type = "bandpass"; filter.frequency.value = 700; filter.Q.value = 0.6; }
    else { filter.type = "lowpass"; filter.frequency.value = 500; }
    const gain = ctx.createGain(); gain.gain.value = 0;
    src.connect(filter); filter.connect(gain); gain.connect(ctx.destination);
    const lfo = ctx.createOscillator(); const lfoGain = ctx.createGain();
    lfo.frequency.value = kind === "waves" ? 0.12 : 0.07; lfoGain.gain.value = kind === "rain" ? 0 : 0.03;
    lfo.connect(lfoGain); lfoGain.connect(gain.gain);
    src.start(); lfo.start();
    gain.gain.linearRampToValueAtTime(kind === "rain" ? 0.05 : 0.07, ctx.currentTime + 1.2);
    return () => {
      try { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime); gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.2); } catch { /* ignore */ }
      setTimeout(() => { try { src.stop(); lfo.stop(); ctx.close(); } catch { /* ignore */ } }, 250);
    };
  }, [on, kind]);
}
