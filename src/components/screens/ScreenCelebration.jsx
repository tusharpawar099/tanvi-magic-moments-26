import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Wind, Sparkles, PartyPopper } from 'lucide-react';
import { fireBirthdayBurst, firePopConfetti } from '../../utils/confetti';
import {
  playPopSound,
  playSparkleChime,
  playBirthdayFanfare,
} from '../../utils/soundEffects';

const BALLOONS = [
  { id: 1, color: '#f2849e', highlight: '#ffd0db', label: '10/10 Vibe ✨', left: '6%', delay: 0 },
  { id: 2, color: '#ffd166', highlight: '#fff1bd', label: 'Chaos Partner 😄', left: '24%', delay: 0.3 },
  { id: 3, color: '#6bcb77', highlight: '#c5f2cb', label: 'Best Listener 🌟', left: '72%', delay: 0.15 },
  { id: 4, color: '#4ea8de', highlight: '#bde4ff', label: 'Certified Legend 🎂', left: '88%', delay: 0.45 },
];

export default function ScreenCelebration({ onNext, soundEnabled }) {
  const [candlesLit, setCandlesLit] = useState([true, true, true]);
  const [poppedBalloons, setPoppedBalloons] = useState([]);
  const [popToast, setPopToast] = useState('');

  const allBlown = candlesLit.every((lit) => !lit);

  const blowCandle = (index) => {
    if (!candlesLit[index]) return;
    const next = [...candlesLit];
    next[index] = false;
    setCandlesLit(next);
    playPopSound(soundEnabled);

    if (next.every((lit) => !lit)) {
      setTimeout(() => {
        fireBirthdayBurst();
        playBirthdayFanfare(soundEnabled);
      }, 150);
    }
  };

  const blowAllCandles = () => {
    if (allBlown) {
      fireBirthdayBurst();
      playSparkleChime(soundEnabled);
      return;
    }
    setCandlesLit([false, false, false]);
    fireBirthdayBurst();
    playBirthdayFanfare(soundEnabled);
  };

  const handleBalloonPop = (balloon, event) => {
    if (poppedBalloons.includes(balloon.id)) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const xRatio = (rect.left + rect.width / 2) / window.innerWidth;
    const yRatio = (rect.top + rect.height / 2) / window.innerHeight;

    firePopConfetti(xRatio, yRatio, balloon.color);
    playPopSound(soundEnabled);
    setPoppedBalloons((prev) => [...prev, balloon.id]);
    setPopToast(balloon.label);
  };

  return (
    <div className="relative w-full max-w-4xl mx-auto px-4 py-4 sm:py-8">
      {/* Floating Interactive Balloons */}
      <div className="relative h-20 sm:h-24 mb-2 pointer-events-none">
        {BALLOONS.map((b) => {
          const isPopped = poppedBalloons.includes(b.id);
          return (
            <AnimatePresence key={b.id}>
              {!isPopped && (
                <motion.button
                  type="button"
                  onClick={(e) => handleBalloonPop(b, e)}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{
                    y: [0, -12, 0],
                    rotate: [-3, 3, -3],
                    opacity: 1,
                  }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{
                    y: { repeat: Infinity, duration: 3 + b.delay, ease: 'easeInOut' },
                    rotate: { repeat: Infinity, duration: 4 + b.delay, ease: 'easeInOut' },
                    opacity: { duration: 0.3 },
                  }}
                  style={{ left: b.left }}
                  className="pointer-events-auto absolute top-0 -translate-x-1/2 cursor-pointer group focus:outline-none"
                  title="Tap to pop balloon!"
                >
                  <svg width="52" height="76" viewBox="0 0 60 88" className="drop-shadow-md group-hover:scale-110 transition-transform">
                    <path
                      d="M30 58 Q26 68 32 76 Q36 82 29 88"
                      fill="none"
                      stroke="#59111b"
                      strokeWidth="1.8"
                    />
                    <ellipse cx="30" cy="28" rx="22" ry="26" fill={b.color} stroke="#59111b" strokeWidth="2.5" />
                    <ellipse cx="22" cy="19" rx="6" ry="9" fill={b.highlight} opacity="0.7" transform="rotate(-18 22 19)" />
                    <polygon points="26,53 34,53 30,59" fill={b.color} stroke="#59111b" strokeWidth="2" />
                  </svg>
                </motion.button>
              )}
            </AnimatePresence>
          );
        })}
      </div>

      {/* Main Celebration Card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative bg-[#fff9f5]/95 border-[3px] border-[#59111b] rounded-[2rem] p-6 sm:p-10 shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.14)] text-center"
      >
        {/* Popped balloon badge */}
        <AnimatePresence>
          {popToast && (
            <motion.div
              key={popToast}
              initial={{ opacity: 0, y: -8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ffd166] border-2 border-[#59111b] text-xs font-bold text-[#3a2428] mb-3"
            >
              <PartyPopper className="w-3.5 h-3.5" />
              Balloon Popped: {popToast}
            </motion.div>
          )}
        </AnimatePresence>

        <motion.h1
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 250, damping: 16 }}
          className="font-display font-black text-3xl sm:text-5xl text-[#b81d33] tracking-tight"
        >
          Happy Birthday Tanvi! 🎂
        </motion.h1>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base md:text-lg text-[#593f44] max-w-2xl mx-auto leading-relaxed font-medium">
          Another year, another collection of memories, laughter and random conversations. Stay happy, keep smiling and keep being the amazing person you are!
        </p>

        {/* Interactive Birthday Cake Illustration */}
        <div className="mt-6 flex flex-col items-center">
          <div className="relative inline-block">
            <svg
              viewBox="0 0 320 250"
              className="w-64 sm:w-76 h-auto drop-shadow-md select-none"
              aria-label="Interactive birthday cake with candles"
            >
              {/* Cake Stand / Plate */}
              <ellipse cx="160" cy="222" rx="126" ry="16" fill="#f9d8df" stroke="#59111b" strokeWidth="3" />
              <ellipse cx="160" cy="218" rx="112" ry="10" fill="#fff9f5" />

              {/* Bottom Tier */}
              <rect x="64" y="148" width="192" height="68" rx="16" fill="#ffd6de" stroke="#59111b" strokeWidth="3.2" />
              {/* Bottom Frosting Drip */}
              <path
                d="M64 162 Q80 182 96 164 Q112 184 128 164 Q144 182 160 164 Q176 184 192 164 Q208 182 224 164 Q240 180 256 162 L256 148 L64 148 Z"
                fill="#fffaf6"
                stroke="#59111b"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Bottom sprinkles */}
              <circle cx="92" cy="192" r="4" fill="#b81d33" />
              <circle cx="130" cy="198" r="4" fill="#6bcb77" />
              <circle cx="165" cy="190" r="4" fill="#ffd166" />
              <circle cx="200" cy="199" r="4" fill="#4ea8de" />
              <circle cx="230" cy="190" r="4" fill="#f2849e" />

              {/* Top Tier */}
              <rect x="94" y="92" width="132" height="58" rx="14" fill="#fde4cf" stroke="#59111b" strokeWidth="3.2" />
              {/* Top Frosting Drip */}
              <path
                d="M94 106 Q108 124 122 108 Q136 126 150 108 Q164 124 178 108 Q192 126 206 108 Q216 118 226 106 L226 92 L94 92 Z"
                fill="#f9a8b8"
                stroke="#59111b"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />
              {/* Top Berry/Sprinkle accents */}
              <circle cx="116" cy="130" r="3.5" fill="#b81d33" />
              <circle cx="160" cy="134" r="3.5" fill="#4ea8de" />
              <circle cx="204" cy="129" r="3.5" fill="#6bcb77" />

              {/* 3 Interactive Candles */}
              {[124, 160, 196].map((cx, idx) => {
                const isLit = candlesLit[idx];
                const candleColors = ['#4ea8de', '#b81d33', '#6bcb77'];
                return (
                  <g
                    key={cx}
                    onClick={() => blowCandle(idx)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`Candle ${idx + 1}: ${isLit ? 'lit, click to blow out' : 'blown out'}`}
                  >
                    {/* Invisible larger tap target */}
                    <rect x={cx - 14} y="24" width="28" height="72" fill="transparent" />
                    {/* Candle stick */}
                    <rect
                      x={cx - 7}
                      y="52"
                      width="14"
                      height="40"
                      rx="4"
                      fill={candleColors[idx]}
                      stroke="#59111b"
                      strokeWidth="2.5"
                    />
                    <path d={`M${cx - 6} 64 L${cx + 6} 58 M${cx - 6} 76 L${cx + 6} 70`} stroke="#ffffff" strokeWidth="2" opacity="0.65" />
                    {/* Wick */}
                    <line x1={cx} y1="45" x2={cx} y2="52" stroke="#3a2428" strokeWidth="2.5" strokeLinecap="round" />

                    {isLit ? (
                      <g className="animate-flicker">
                        <ellipse cx={cx} cy="34" rx="8" ry="12" fill="#ffd166" opacity="0.45" />
                        <path
                          d={`M${cx} 22 C${cx + 7} 31 ${cx + 6} 43 ${cx} 45 C${cx - 6} 43 ${cx - 7} 31 ${cx} 22 Z`}
                          fill="#ff9f1c"
                          stroke="#b81d33"
                          strokeWidth="1.4"
                        />
                        <path
                          d={`M${cx} 29 C${cx + 3.5} 34 ${cx + 3} 41 ${cx} 43 C${cx - 3} 41 ${cx - 3.5} 34 ${cx} 29 Z`}
                          fill="#fff3b0"
                        />
                      </g>
                    ) : (
                      <motion.g
                        initial={{ opacity: 0.9, y: 0 }}
                        animate={{ opacity: 0, y: -16 }}
                        transition={{ duration: 1.2 }}
                      >
                        <path
                          d={`M${cx} 40 Q${cx - 5} 32 ${cx + 2} 25`}
                          fill="none"
                          stroke="#9e878b"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                      </motion.g>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Interactive Candle Controls */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={blowAllCandles}
              className="reel-btn-secondary px-5 py-2.5 rounded-full text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {allBlown ? (
                <>
                  <Sparkles className="w-4 h-4 text-[#b81d33]" />
                  Pop More Confetti!
                </>
              ) : (
                <>
                  <Wind className="w-4 h-4 text-[#b81d33]" />
                  Tap Candles or Blow Wish 💨
                </>
              )}
            </button>
          </div>

          <AnimatePresence>
            {allBlown && (
              <motion.p
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-script text-2xl sm:text-3xl text-[#b81d33] mt-3"
              >
                Wish locked in!! ✨ May this year be your brightest yet!
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Tip + Next CTA */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-4 pt-5 border-t-2 border-dashed border-[#b81d33]/20">
          <span className="font-hand text-xl text-[#6d5258]">
            💡 Psst: you can pop the floating balloons too!
          </span>
          <button
            type="button"
            onClick={() => {
              playPopSound(soundEnabled);
              onNext();
            }}
            className="reel-btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Friendship Memories
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
