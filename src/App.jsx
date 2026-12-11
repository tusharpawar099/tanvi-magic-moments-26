import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import ScrapbookBackground from './components/ScrapbookBackground';
import ScreenIntro from './components/screens/ScreenIntro';
import ScreenCelebration from './components/screens/ScreenCelebration';
import ScreenMemories from './components/screens/ScreenMemories';
import ScreenPlayZone from './components/screens/ScreenPlayZone';
import ScreenLetter from './components/screens/ScreenLetter';
import ScreenFinalGift from './components/screens/ScreenFinalGift';
import { playPopSound } from './utils/soundEffects';

const STAGES = [
  { id: 0, label: 'Intro' },
  { id: 1, label: 'Cake' },
  { id: 2, label: 'Memories' },
  { id: 3, label: 'Play Zone' },
  { id: 4, label: 'Letter' },
  { id: 5, label: 'Gift' },
];

export default function App() {
  const [stage, setStage] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [stage]);

  const handleStageSelect = (id) => {
    playPopSound(soundEnabled);
    setStage(id);
  };

  return (
    <div className="paper-canvas min-h-screen flex flex-col relative selection:bg-[#f6b8c4] selection:text-[#8f1426]">
      <ScrapbookBackground />

      {/* Top Navigation & Audio Bar */}
      <header className="relative z-20 w-full max-w-4xl mx-auto px-4 pt-4 sm:pt-6 flex items-center justify-between gap-2">
        {/* Cute Brand Badge */}
        <div className="inline-flex items-center gap-2 bg-[#fff9f5]/90 border-2 border-[#59111b] rounded-full px-3.5 py-1.5 shadow-sm">
          <Sparkles className="w-4 h-4 text-[#b81d33]" />
          <span className="font-display font-bold text-xs sm:text-sm text-[#8f1426]">
            Tanvi&apos;s Birthday
          </span>
        </div>

        {/* Interactive Stage Stepper */}
        <nav aria-label="Birthday surprise stages" className="hidden sm:flex items-center gap-1 bg-[#fff9f5]/90 border-2 border-[#59111b] rounded-full p-1 shadow-sm">
          {STAGES.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleStageSelect(s.id)}
                className={`px-2.5 py-1 rounded-full text-xs font-bold transition cursor-pointer ${
                  active
                    ? 'bg-[#b81d33] text-white shadow-xs'
                    : 'text-[#6d5258] hover:text-[#8f1426] hover:bg-[#f9d8df]/50'
                }`}
              >
                {s.id + 1}. {s.label}
              </button>
            );
          })}
        </nav>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={() => setSoundEnabled((prev) => !prev)}
          className="inline-flex items-center gap-1.5 bg-[#fff9f5]/90 border-2 border-[#59111b] rounded-full px-3 py-1.5 text-xs font-bold text-[#8f1426] shadow-sm hover:bg-[#f9d8df]/50 transition cursor-pointer"
          aria-label={soundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
          title={soundEnabled ? 'Sound Effects: On' : 'Sound Effects: Off'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          <span className="hidden xs:inline">{soundEnabled ? 'Sound On' : 'Muted'}</span>
        </button>
      </header>

      {/* Mobile Stage Stepper */}
      <div className="relative z-20 sm:hidden flex justify-center px-4 mt-3">
        <nav aria-label="Mobile stages" className="flex items-center gap-1 bg-[#fff9f5]/90 border-2 border-[#59111b] rounded-full p-1 shadow-xs overflow-x-auto max-w-full">
          {STAGES.map((s) => {
            const active = stage === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => handleStageSelect(s.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${
                  active ? 'bg-[#b81d33] text-white' : 'text-[#6d5258]'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Active Screen Stage */}
      <main className="relative z-10 flex-1 flex items-center justify-center py-2 sm:py-4">
        <AnimatePresence mode="wait">
          {stage === 0 && (
            <motion.div
              key="stage-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <ScreenIntro onNext={() => setStage(1)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
          {stage === 1 && (
            <motion.div
              key="stage-1"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <ScreenCelebration onNext={() => setStage(2)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
          {stage === 2 && (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <ScreenMemories onNext={() => setStage(3)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
          {stage === 3 && (
            <motion.div
              key="stage-3"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <ScreenPlayZone onNext={() => setStage(4)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
          {stage === 4 && (
            <motion.div
              key="stage-4"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <ScreenLetter onNext={() => setStage(5)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
          {stage === 5 && (
            <motion.div
              key="stage-5"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <ScreenFinalGift onReplay={() => setStage(0)} soundEnabled={soundEnabled} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Subtle Footer */}
      <footer className="relative z-10 text-center pb-5 px-4 text-xs text-[#6d5258]/80 font-medium">
        Made specially for Tanvi • 12 December 2026 • Friendship Edition 🎂
      </footer>
    </div>
  );
}
