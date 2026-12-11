import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, RotateCcw, Sparkles, Trophy, Gamepad2 } from 'lucide-react';
import { fireBirthdayBurst, firePopConfetti } from '../../utils/confetti';
import { playPopSound, playSparkleChime, playBirthdayFanfare } from '../../utils/soundEffects';

const CARD_PAIRS = [
  { key: 'cat', emoji: '🐱', label: 'Party Cat', bg: 'bg-[#ffe4ea]' },
  { key: 'cake', emoji: '🎂', label: 'Birthday Cake', bg: 'bg-[#fff2d6]' },
  { key: 'cupcake', emoji: '🧁', label: 'Cupcake', bg: 'bg-[#e2f8e6]' },
  { key: 'balloon', emoji: '🎈', label: 'Balloon', bg: 'bg-[#e4f2ff]' },
  { key: 'coffee', emoji: '☕', label: '2 AM Coffee', bg: 'bg-[#f8e7dc]' },
  { key: 'gift', emoji: '🎁', label: 'Gift Box', bg: 'bg-[#f6e3ff]' },
];

function createShuffledDeck() {
  const deck = [...CARD_PAIRS, ...CARD_PAIRS].map((card, index) => ({
    ...card,
    uid: `${card.key}-${index}-${Math.random().toString(36).slice(2, 6)}`,
  }));
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function ScreenPlayZone({ onNext, soundEnabled }) {
  const [cards, setCards] = useState(() => createShuffledDeck());
  const [flippedIds, setFlippedIds] = useState([]);
  const [matchedKeys, setMatchedKeys] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const isWon = matchedKeys.length === CARD_PAIRS.length;

  useEffect(() => {
    if (flippedIds.length !== 2) return undefined;

    const [firstId, secondId] = flippedIds;
    const firstCard = cards.find((c) => c.uid === firstId);
    const secondCard = cards.find((c) => c.uid === secondId);

    if (!firstCard || !secondCard) return undefined;

    setLocked(true);

    if (firstCard.key === secondCard.key) {
      const nextMatched = [...matchedKeys, firstCard.key];
      setMatchedKeys(nextMatched);
      setFlippedIds([]);
      setLocked(false);
      playSparkleChime(soundEnabled);
      firePopConfetti(0.5, 0.55, '#ffd166');

      if (nextMatched.length === CARD_PAIRS.length) {
        setTimeout(() => {
          fireBirthdayBurst();
          playBirthdayFanfare(soundEnabled);
        }, 250);
      }
      return undefined;
    }

    const timer = setTimeout(() => {
      setFlippedIds([]);
      setLocked(false);
    }, 680);

    return () => clearTimeout(timer);
  }, [flippedIds, cards, matchedKeys, soundEnabled]);

  const handleCardClick = (card) => {
    if (locked) return;
    if (matchedKeys.includes(card.key)) return;
    if (flippedIds.includes(card.uid)) return;

    playPopSound(soundEnabled);
    const nextFlipped = [...flippedIds, card.uid];
    setFlippedIds(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
    }
  };

  const handleReset = () => {
    playPopSound(soundEnabled);
    setCards(createShuffledDeck());
    setFlippedIds([]);
    setMatchedKeys([]);
    setMoves(0);
    setLocked(false);
  };

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-4 sm:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative bg-[#fff9f5]/95 border-[3px] border-[#59111b] rounded-[2rem] p-5 sm:p-9 shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.14)]"
      >
        {/* Header */}
        <div className="text-center mb-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ffd166] border border-[#59111b]/30 text-xs font-extrabold text-[#3a2428] mb-2">
            <Gamepad2 className="w-3.5 h-3.5 text-[#8f1426]" />
            CAT &amp; CAKE MEMORY PLAY ZONE
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-[#b81d33] tracking-tight">
            Match the Party Pairs! 🐱🎂
          </h2>
          <p className="font-hand text-xl sm:text-2xl text-[#6d5258] mt-1">
            Puzzle lover test: flip cards &amp; match all 6 birthday pairs!
          </p>
        </div>

        {/* Score & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5 px-3 py-2.5 rounded-2xl bg-[#fbf2ec] border-2 border-[#59111b]/15">
          <div className="flex items-center gap-4 text-xs sm:text-sm font-bold text-[#3a2428]">
            <span>
              Pairs: <span className="text-[#b81d33]">{matchedKeys.length}/{CARD_PAIRS.length}</span>
            </span>
            <span>
              Moves: <span className="text-[#b81d33]">{moves}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#59111b] text-xs font-bold text-[#8f1426] hover:bg-[#f9d8df]/60 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Shuffle Cards
          </button>
        </div>

        {/* 4x3 Card Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4 max-w-xl mx-auto">
          {cards.map((card) => {
            const isMatched = matchedKeys.includes(card.key);
            const isRevealed = isMatched || flippedIds.includes(card.uid);

            return (
              <motion.button
                key={card.uid}
                type="button"
                onClick={() => handleCardClick(card)}
                whileHover={!isRevealed ? { scale: 1.04 } : {}}
                whileTap={!isRevealed ? { scale: 0.95 } : {}}
                className={`relative aspect-square rounded-2xl border-[2.5px] border-[#59111b] cursor-pointer transition-all select-none flex flex-col items-center justify-center p-2 ${
                  isRevealed
                    ? `${card.bg} shadow-[0_4px_0_#59111b]`
                    : 'bg-gradient-to-br from-[#c9233a] to-[#9e1628] text-white shadow-[0_5px_0_#59111b]'
                } ${isMatched ? 'ring-2 ring-[#6bcb77] ring-offset-2' : ''}`}
                aria-label={isRevealed ? card.label : 'Hidden memory card'}
              >
                {isRevealed ? (
                  <motion.div
                    initial={{ scale: 0.6, rotateY: 90 }}
                    animate={{ scale: 1, rotateY: 0 }}
                    transition={{ duration: 0.22 }}
                    className="flex flex-col items-center justify-center"
                  >
                    <span className="text-3xl sm:text-4xl leading-none">{card.emoji}</span>
                    <span className="font-hand text-sm sm:text-base font-bold text-[#3a2428] mt-1 leading-none">
                      {card.label}
                    </span>
                  </motion.div>
                ) : (
                  <div className="flex flex-col items-center justify-center opacity-95">
                    <Sparkles className="w-6 h-6 sm:w-7 sm:h-7 text-[#ffd166]" />
                    <span className="font-script text-base sm:text-lg text-[#fff9f5] mt-0.5">
                      ?
                    </span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Win Banner */}
        <AnimatePresence>
          {isWon && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className="mt-6 p-4 rounded-2xl bg-[#e2f8e6] border-2 border-[#59111b] text-center"
            >
              <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#1f6b32]">
                <Trophy className="w-4 h-4" />
                PURR-FECT MEMORY! Cleared in {moves} moves! 🎉
              </div>
              <p className="font-hand text-xl text-[#3a2428] mt-1">
                Sudoku champion energy confirmed — zero Claude needed! 🐾
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next CTA */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-between gap-3 pt-5 border-t-2 border-dashed border-[#b81d33]/20">
          <span className="font-hand text-xl text-[#6d5258]">
            {isWon ? 'Ready for your birthday letter?' : 'Play a round or jump straight to your letter!'}
          </span>
          <button
            type="button"
            onClick={() => {
              playPopSound(soundEnabled);
              onNext();
            }}
            className="reel-btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Open Special Message
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
