import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, Sparkles, RotateCcw, Award } from 'lucide-react';
import { CakeCatSticker } from '../CatStickers';
import { fireGrandFinale, fireBirthdayBurst } from '../../utils/confetti';
import { playPopSound, playBirthdayFanfare } from '../../utils/soundEffects';

export default function ScreenFinalGift({ onReplay, soundEnabled }) {
  const [unboxed, setUnboxed] = useState(false);

  const handleOpenGift = () => {
    if (unboxed) return;
    setUnboxed(true);
    fireGrandFinale();
    playBirthdayFanfare(soundEnabled);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 sm:py-8">
      <AnimatePresence mode="wait">
        {!unboxed ? (
          <motion.div
            key="gift-closed"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 1.08 }}
            transition={{ duration: 0.4 }}
            className="bg-[#fff9f5]/95 border-[3px] border-[#59111b] rounded-[2rem] p-8 sm:p-12 text-center shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.16)]"
          >
            <h2 className="font-script text-4xl sm:text-5xl text-[#b81d33] mb-3">
              Here&apos;s a surprise for you !!!
            </h2>
            <p className="text-sm sm:text-base text-[#6d5258] mb-8">
              One last birthday gift waiting to be unwrapped...
            </p>

            {/* Interactive Ribbon Gift Box SVG */}
            <motion.button
              type="button"
              onClick={handleOpenGift}
              animate={{ y: [0, -10, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              className="mx-auto block cursor-pointer focus:outline-none"
              aria-label="Tap to open final gift box"
            >
              <svg viewBox="0 0 240 230" className="w-48 h-48 sm:w-56 sm:h-56 drop-shadow-xl">
                {/* Sparkles */}
                <path d="M36 62 L40 72 L50 76 L40 80 L36 90 L32 80 L22 76 L32 72 Z" fill="#ffd166" stroke="#59111b" strokeWidth="1.5" />
                <path d="M204 52 L207 60 L215 63 L207 66 L204 74 L201 66 L193 63 L201 60 Z" fill="#f2849e" stroke="#59111b" strokeWidth="1.5" />

                {/* Gift Box Body */}
                <rect x="46" y="96" width="148" height="112" rx="14" fill="#ffd6de" stroke="#59111b" strokeWidth="4" />
                {/* Vertical Ribbon */}
                <rect x="106" y="96" width="28" height="112" fill="#b81d33" stroke="#59111b" strokeWidth="3" />
                {/* Horizontal Ribbon */}
                <rect x="46" y="140" width="148" height="22" fill="#b81d33" stroke="#59111b" strokeWidth="3" />

                {/* Box Lid */}
                <rect x="36" y="70" width="168" height="32" rx="10" fill="#ffe6eb" stroke="#59111b" strokeWidth="4" />
                <rect x="106" y="70" width="28" height="32" fill="#b81d33" stroke="#59111b" strokeWidth="3" />

                {/* Big Bow on Top */}
                <path
                  d="M120 70 C96 34 62 44 74 68 C84 82 110 72 120 70 Z"
                  fill="#d62839"
                  stroke="#59111b"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M120 70 C144 34 178 44 166 68 C156 82 130 72 120 70 Z"
                  fill="#d62839"
                  stroke="#59111b"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                <circle cx="120" cy="68" r="11" fill="#ffd166" stroke="#59111b" strokeWidth="3" />
              </svg>
            </motion.button>

            <button
              type="button"
              onClick={handleOpenGift}
              className="reel-btn-primary mt-6 px-8 py-4 rounded-full font-display font-bold text-lg inline-flex items-center gap-2.5 cursor-pointer"
            >
              <Gift className="w-5 h-5" />
              Open Your Gift! 🎁
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="gift-opened"
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 230, damping: 18 }}
            className="relative bg-[#fff9f5]/95 border-[3px] border-[#59111b] rounded-[2rem] p-6 sm:p-11 text-center shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.18)]"
          >
            {/* Bestie Badge */}
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#ffd166] border-2 border-[#59111b] text-xs sm:text-sm font-extrabold text-[#3a2428] mb-5">
              <Award className="w-4 h-4 text-[#8f1426]" />
              SPECIAL BIRTHDAY WISH • 12 DEC 2026
            </div>

            {/* Cute Cat Holding Birthday Cake Sticker */}
            <motion.div
              initial={{ scale: 0.7, rotate: -4 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.15, type: 'spring', stiffness: 240 }}
              className="flex flex-col items-center mb-5"
            >
              <div className="relative animate-float-slow">
                <CakeCatSticker className="w-60 sm:w-68 h-auto drop-shadow-md" />
                <span className="absolute -top-2 -right-3 bg-[#fff9f5] text-[#b81d33] border-2 border-[#59111b] rounded-full px-3 py-1 text-xs font-extrabold rotate-[6deg] shadow-sm">
                  Meow! Cake for you! 🎂🐾
                </span>
              </div>
            </motion.div>

            <h2 className="font-display font-black text-3xl sm:text-5xl text-[#b81d33] tracking-tight leading-tight">
              Once again, Happy Birthday Tanvi! ✨
            </h2>
            <p className="font-script text-3xl sm:text-4xl text-[#8f1426] mt-3">
              Keep smiling and stay awesome!
            </p>

            <p className="text-sm sm:text-base text-[#6d5258] mt-4 max-w-lg mx-auto leading-relaxed">
              Sending you good vibes, unlimited snacks, and 5 mandatory minutes of cat purring today! 🎂🎉
            </p>
            <p className="font-hand text-2xl font-bold text-[#8f1426] mt-2">
              — Your friend, Tushar 🙌
            </p>

            {/* Replay & Extra Confetti Actions */}
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  fireBirthdayBurst();
                }}
                className="reel-btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5" />
                Pop More Confetti! 🎉
              </button>

              <button
                type="button"
                onClick={() => {
                  playPopSound(soundEnabled);
                  onReplay();
                }}
                className="reel-btn-secondary w-full sm:w-auto px-6 py-3.5 rounded-full font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Replay From Start
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
