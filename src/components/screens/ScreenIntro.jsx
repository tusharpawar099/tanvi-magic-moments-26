import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, RotateCcw, Calendar } from 'lucide-react';
import {
  PeekingCatSticker,
  GrumpyCatSticker,
  PartyCatSticker,
} from '../CatStickers';
import { fireBirthdayBurst } from '../../utils/confetti';
import { playPopSound, playWhooshSound, playSparkleChime } from '../../utils/soundEffects';

export default function ScreenIntro({ onNext, soundEnabled }) {
  // 'ask' | 'grumpy' | 'ready'
  const [mood, setMood] = useState('ask');

  const handleOpenClick = () => {
    playSparkleChime(soundEnabled);
    fireBirthdayBurst();
    setMood('ready');
  };

  const handleNoClick = () => {
    playWhooshSound(soundEnabled);
    setMood('grumpy');
  };

  const handleGoBack = () => {
    playPopSound(soundEnabled);
    setMood('ask');
  };

  const nameLetters = 'TANVI!!'.split('');

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 sm:py-10">
      <AnimatePresence mode="wait">
        {mood === 'ask' && (
          <motion.div
            key="intro-ask"
            initial={{ opacity: 0, y: 26, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="relative bg-[#fff9f5]/90 backdrop-blur-sm border-[3px] border-[#59111b] rounded-[2rem] p-6 sm:p-10 shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.14)]"
          >
            {/* Washi tape corners */}
            <div className="absolute -top-3.5 left-8 w-20 h-6 bg-[#f9c6d3]/85 rotate-[-4deg] rounded-sm border border-[#b81d33]/20" />
            <div className="absolute -top-3.5 right-8 w-20 h-6 bg-[#fde0be]/90 rotate-[5deg] rounded-sm border border-[#b81d33]/20" />

            {/* Date pill */}
            <div className="flex justify-center sm:justify-start mb-5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f9d8df] border border-[#b81d33]/25 text-xs sm:text-sm font-semibold text-[#8f1426]">
                <Calendar className="w-3.5 h-3.5" />
                12 December 2026 • Birthday Edition
              </span>
            </div>

            <div className="flex flex-col-reverse sm:flex-row items-center justify-between gap-6 sm:gap-8">
              {/* Left Text Block */}
              <div className="text-center sm:text-left flex-1">
                <motion.p
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 }}
                  className="font-display font-black text-3xl sm:text-4xl text-[#b81d33] tracking-tight"
                >
                  HEY
                </motion.p>

                <h1
                  className="font-display font-black text-5xl sm:text-6xl text-[#8f1426] tracking-tight leading-none mt-1 flex justify-center sm:justify-start flex-wrap"
                  aria-label="Tanvi!!"
                >
                  {nameLetters.map((char, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0, y: 24, rotate: -8 }}
                      animate={{ opacity: 1, y: 0, rotate: 0 }}
                      transition={{
                        delay: 0.25 + idx * 0.07,
                        type: 'spring',
                        stiffness: 320,
                        damping: 16,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </h1>

                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.72 }}
                  className="font-script text-3xl sm:text-4xl text-[#b81d33] mt-3 leading-snug"
                >
                  I made something for you ✨
                </motion.p>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="text-sm sm:text-base text-[#6d5258] mt-3 max-w-md mx-auto sm:mx-0"
                >
                  A tiny birthday surprise from your friend Tushar — packed with cake, inside-joke memories, and zero boring templates.
                </motion.p>

                {/* Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.0 }}
                  className="mt-7 flex flex-col sm:flex-row items-center gap-3.5 justify-center sm:justify-start"
                >
                  <button
                    type="button"
                    onClick={handleOpenClick}
                    className="reel-btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full font-display font-bold text-base sm:text-lg inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-5 h-5" />
                    Open Your Surprise
                  </button>

                  <button
                    type="button"
                    onClick={handleNoClick}
                    className="reel-btn-secondary w-full sm:w-auto px-6 py-3 rounded-full font-semibold text-sm sm:text-base cursor-pointer"
                  >
                    No, maybe later
                  </button>
                </motion.div>
              </div>

              {/* Right Sticker */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75, rotate: 6 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ delay: 0.35, type: 'spring', stiffness: 220, damping: 15 }}
                className="shrink-0"
              >
                <div className="animate-float-slow relative">
                  <PeekingCatSticker className="w-40 h-40 sm:w-48 sm:h-48 drop-shadow-md" />
                  <span className="absolute -bottom-1 -right-2 bg-[#ffd166] text-[#3a2428] border-2 border-[#59111b] rounded-full px-3 py-0.5 text-xs font-bold rotate-[-6deg] shadow-sm">
                    for you! 🎂
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {mood === 'grumpy' && (
          <motion.div
            key="intro-grumpy"
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 280, damping: 20 }}
            className="relative bg-[#fff5f6] border-[3px] border-[#59111b] rounded-[2rem] p-8 sm:p-12 text-center shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.16)] max-w-lg mx-auto"
          >
            <motion.div
              animate={{ rotate: [-2, 2, -2] }}
              transition={{ repeat: Infinity, duration: 1.4 }}
              className="flex justify-center mb-4"
            >
              <GrumpyCatSticker className="w-44 h-44" />
            </motion.div>

            <h2 className="font-display font-black text-4xl sm:text-5xl text-[#b81d33] tracking-tight">
              HOW DARE YOU!!
            </h2>
            <p className="font-hand text-2xl sm:text-3xl text-[#6d5258] mt-2">
              You really thought skipping your birthday surprise was allowed? 😤
            </p>

            <button
              type="button"
              onClick={handleGoBack}
              className="reel-btn-primary mt-7 px-8 py-3.5 rounded-full font-script text-2xl font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              Go back
            </button>
          </motion.div>
        )}

        {mood === 'ready' && (
          <motion.div
            key="intro-ready"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="relative bg-[#fff9f5] border-[3px] border-[#59111b] rounded-[2rem] p-8 sm:p-12 text-center shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.16)] max-w-lg mx-auto"
          >
            <motion.div
              initial={{ y: 16, scale: 0.8 }}
              animate={{ y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 14 }}
              className="flex justify-center mb-4"
            >
              <PartyCatSticker className="w-44 h-44 animate-float-slow" />
            </motion.div>

            <h2 className="font-script font-bold text-4xl sm:text-5xl text-[#b81d33]">
              That&apos;s the spirit!! 🎉
            </h2>
            <p className="text-[#6d5258] mt-2 text-base sm:text-lg">
              Ready for cake, memories &amp; chaos, Tanvi?
            </p>

            <motion.button
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playPopSound(soundEnabled);
                onNext();
              }}
              className="reel-btn-primary mt-7 px-9 py-4 rounded-full font-display font-bold text-lg inline-flex items-center gap-2.5 cursor-pointer"
            >
              Click to Celebrate
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
