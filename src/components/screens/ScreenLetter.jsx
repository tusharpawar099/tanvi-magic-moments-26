import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, MailOpen, Sparkles, Star } from 'lucide-react';
import { fireBirthdayBurst } from '../../utils/confetti';
import { playPopSound, playSparkleChime } from '../../utils/soundEffects';

export default function ScreenLetter({ onNext, soundEnabled }) {
  const [opened, setOpened] = useState(false);

  const handleOpenEnvelope = () => {
    if (opened) return;
    setOpened(true);
    playSparkleChime(soundEnabled);
    setTimeout(() => {
      fireBirthdayBurst();
    }, 280);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 sm:py-8">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="envelope-closed"
            initial={{ opacity: 0, y: 24, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.94 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center text-center py-4 sm:py-8"
          >
            <p className="font-script text-4xl sm:text-5xl text-[#b81d33] mb-6">
              A special message for you...
            </p>

            {/* Interactive Wax-Sealed Envelope matching Reel 00:26-00:29 */}
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.03, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              className="relative w-full max-w-md cursor-pointer group focus:outline-none"
              aria-label="Open birthday letter envelope"
            >
              <div className="relative bg-[#fff6ef] border-[3px] border-[#59111b] rounded-3xl shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.16)] overflow-hidden aspect-[16/11] flex flex-col items-center justify-center p-6">
                {/* Envelope flap lines */}
                <svg
                  viewBox="0 0 400 260"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 0 L200 138 L400 0"
                    fill="#fbe3e8"
                    stroke="#59111b"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M0 260 L155 128 M400 260 L245 128"
                    fill="none"
                    stroke="#59111b"
                    strokeWidth="2.5"
                    opacity="0.35"
                  />
                </svg>

                {/* Crimson Star Wax Seal (strictly platonic — star emblem, no romantic hearts) */}
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="relative z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#b81d33] border-[3px] border-[#59111b] shadow-lg flex items-center justify-center mb-3 group-hover:bg-[#a11529] transition-colors"
                >
                  <Star className="w-8 h-8 sm:w-9 sm:h-9 text-[#ffd166] fill-[#ffd166]" />
                </motion.div>

                <p className="relative z-10 font-script text-3xl sm:text-4xl text-[#8f1426] mt-2">
                  For you, Tanvi ✨
                </p>
                <span className="relative z-10 mt-2 inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-[#ffd166] border-2 border-[#59111b] text-xs sm:text-sm font-bold text-[#3a2428]">
                  <MailOpen className="w-4 h-4" />
                  Tap to Open Envelope
                </span>
              </div>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter-opened"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ type: 'spring', stiffness: 210, damping: 20 }}
            className="relative"
          >
            {/* Lined Notebook Letter Card matching Reel 00:30 */}
            <div className="lined-letter-paper relative border-[3px] border-[#59111b] rounded-[1.75rem] p-6 sm:p-10 pl-12 sm:pl-14 shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.16)]">
              {/* Decorative Washi Tape */}
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#f9c6d3]/90 -rotate-1 rounded-sm border border-[#59111b]/20" />

              <div className="flex items-center justify-between gap-2 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#b81d33]">
                  <Sparkles className="w-4 h-4" />
                  Birthday Note
                </span>
                <span className="font-hand text-xl sm:text-2xl text-[#6d5258]">
                  12 Dec 2026
                </span>
              </div>

              <h2 className="font-script text-3xl sm:text-4xl text-[#b81d33] mb-4">
                Dear Tanvi,
              </h2>

              <div className="space-y-4 font-hand text-[1.35rem] sm:text-[1.5rem] text-[#3a2428] leading-[2rem]">
                <p>
                  Happy Birthday! Today is officially your day — which, let&apos;s be honest, is pretty convenient because now you actually have a solid excuse to relax, eat good food, and act like royalty for 24 hours straight.
                </p>
                <p>
                  One of the best things about you is how effortlessly real and funny you are. You have that rare talent of keeping a completely calm poker face while delivering the sharpest one-liners, and somehow staying creative, curious, and sharp at the same time — whether you&apos;re building cool tech projects, painting, solving puzzles, or just surviving another regular day.
                </p>
                <p>
                  As you step into a brand-new year, I hope you chase every big dream you have — and actually hit all of them. May this year bring you exciting wins, zero unnecessary stress, unlimited good snacks, and a sleep schedule that finally makes sense (okay, maybe let&apos;s keep the goals realistic!).
                </p>
                <p>
                  Keep smiling, stay unapologetically yourself, and never lose that wit. Wishing you happiness, success, and the brightest year ahead!
                </p>
                <p className="text-[#8f1426] font-bold pt-1">
                  P.S. Official Birthday Rule: Today you&apos;re not allowed to overthink anything, and every cute cat you spot legally owes you at least five minutes of purring. 🐾
                </p>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-4 border-t border-dashed border-[#b81d33]/30">
                <div>
                  <p className="font-script text-2xl sm:text-3xl text-[#b81d33]">
                    Cheers to our friendship,
                  </p>
                  <p className="font-hand text-2xl font-bold text-[#3a2428]">
                    — Your friend, Tushar 🙌✨
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    playPopSound(soundEnabled);
                    onNext();
                  }}
                  className="reel-btn-primary px-7 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Final Surprise
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
