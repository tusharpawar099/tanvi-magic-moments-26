import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Camera, Sparkles, X, ImagePlus } from 'lucide-react';
import { playPopSound } from '../../utils/soundEffects';

const INITIAL_MEMORIES = [
  {
    id: 'm1',
    title: 'Chemistry Notes = Sleep Pill',
    caption: '"I\'ll read Chemistry notes, neend aa jayegi 😂" — while our sleep schedule stayed permanently broken at 3 AM.',
    note: 'From "I\'ll try to sleep now" at 12:16 AM to still chatting at 3:25 AM debating assignments and blaming our caffeine intake!',
    tilt: '-rotate-2',
    tapeColor: '#f9c6d3',
    bgGrad: 'from-[#ffe4ea] to-[#ffd2dc]',
    emoji: '🧪😴',
    tag: '2 AM Vibes',
  },
  {
    id: 'm2',
    title: '"I\'m Not Tanvi, I\'m AI"',
    caption: '"Claude will be our teacher 🫰🏻" — plus surviving BEE, IKS & PSLB with last-minute Eagle Xerox runs.',
    note: 'Between "Mera sirf aadha complete hai" -> "Maine start bhi nahi kiya 🥶", 110 km/hr exam writing, and AI excuses — we somehow survived!',
    tilt: 'rotate-2',
    tapeColor: '#fde0be',
    bgGrad: 'from-[#fff2d6] to-[#ffe0b2]',
    emoji: '🤖📚',
    tag: 'Exam Chaos',
  },
  {
    id: 'm3',
    title: 'Satpal Sir & Attendance Wars',
    caption: '"Satpal sir puch rahe the Tushar kyu nahi aaya?... Jk lol" — plus 75% vs 88% attendance flexes!',
    note: 'My soul literally left my body for 40 seconds before you said "Jk lol" — deserving at least "7 country se 7 tope ki salami 🫡"!',
    tilt: '-rotate-1',
    tapeColor: '#c9efd0',
    bgGrad: 'from-[#e2f8e6] to-[#c7efd0]',
    emoji: '🏫💀',
    tag: 'College Lore',
  },
  {
    id: 'm4',
    title: 'December Legend & Cat Tax',
    caption: '"Mere jaise mahan vyakti ka janmdin 🥳" — still waiting on that birthday party & coffee deal!',
    note: 'You officially owe a party ("Chalo bhai de dungi 😏") and coffee — and may every stray cat you spot today give you maximum purrs!',
    tilt: 'rotate-2',
    tapeColor: '#cde7fb',
    bgGrad: 'from-[#e4f2ff] to-[#cce6ff]',
    emoji: '🐱☕',
    tag: 'Bestie Rules',
  },
];

function PolaroidArtwork({ emoji, title, bgGrad }) {
  return (
    <div className={`w-full h-full bg-gradient-to-br ${bgGrad} flex flex-col items-center justify-center p-4 relative overflow-hidden`}>
      {/* Subtle doodle pattern */}
      <div className="absolute top-3 left-3 w-3 h-3 rounded-full bg-white/70" />
      <div className="absolute bottom-3 right-4 w-4 h-4 rounded-full bg-white/60" />
      <div className="text-5xl sm:text-6xl mb-2 drop-shadow-sm">{emoji}</div>
      <span className="font-hand text-xl sm:text-2xl font-bold text-[#3a2428] text-center leading-tight">
        {title}
      </span>
    </div>
  );
}

export default function ScreenMemories({ onNext, soundEnabled }) {
  const [customPhotos, setCustomPhotos] = useState({});
  const [activeMemory, setActiveMemory] = useState(null);

  const handlePhotoUpload = (id, event) => {
    event.stopPropagation();
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setCustomPhotos((prev) => ({ ...prev, [id]: reader.result }));
      playPopSound(soundEnabled);
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative bg-[#fff9f5]/95 border-[3px] border-[#59111b] rounded-[2rem] p-5 sm:p-9 shadow-[0_14px_0_#59111b,0_25px_50px_rgba(89,17,27,0.14)]"
      >
        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#f9d8df] border border-[#b81d33]/25 text-xs font-bold text-[#8f1426] mb-2">
            <Camera className="w-3.5 h-3.5" />
            FRIENDSHIP ARCHIVES
          </div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-[#b81d33] tracking-tight">
            Friendship Memories
          </h2>
          <p className="font-script text-2xl sm:text-3xl text-[#6d5258] mt-1">
            Tap any Polaroid for the inside-joke story — or add our photos!
          </p>
        </div>

        {/* 2x2 Polaroid Scrapbook Collage (matching the Instagram Reel's 4-photo grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-7 max-w-2xl mx-auto">
          {INITIAL_MEMORIES.map((mem, idx) => {
            const uploadedSrc = customPhotos[mem.id];
            return (
              <motion.div
                key={mem.id}
                initial={{ opacity: 0, y: 24, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.1, type: 'spring', stiffness: 240, damping: 18 }}
                whileHover={{ scale: 1.03, rotate: 0 }}
                onClick={() => {
                  playPopSound(soundEnabled);
                  setActiveMemory(mem);
                }}
                className={`polaroid-card relative p-3 pb-5 rounded-md cursor-pointer transition-transform ${mem.tilt}`}
              >
                {/* Washi tape at top */}
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-5 rounded-sm opacity-90 border border-[#59111b]/15"
                  style={{ backgroundColor: mem.tapeColor }}
                />

                {/* Photo Frame */}
                <div className="relative aspect-[4/3] w-full rounded-sm overflow-hidden border border-[#3a2428]/10 bg-[#faf1ea]">
                  {uploadedSrc ? (
                    <img
                      src={uploadedSrc}
                      alt={mem.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <PolaroidArtwork emoji={mem.emoji} title={mem.title} bgGrad={mem.bgGrad} />
                  )}

                  {/* Optional Add/Swap Photo button */}
                  <label
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-2 right-2 bg-white/90 hover:bg-white text-[#8f1426] border border-[#59111b]/30 rounded-full px-2.5 py-1 text-[11px] font-bold inline-flex items-center gap-1 shadow-sm cursor-pointer transition"
                    title="Add your own photo to this Polaroid"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    {uploadedSrc ? 'Change' : 'Add Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => handlePhotoUpload(mem.id, e)}
                    />
                  </label>
                </div>

                {/* Polaroid Caption */}
                <div className="mt-3 px-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-hand text-2xl font-bold text-[#8f1426] leading-none">
                      {mem.title}
                    </h3>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#f9d8df] text-[#8f1426] shrink-0">
                      {mem.tag}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#593f44] mt-1.5 leading-snug">
                    {mem.caption}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bold Scrapbook Banner matching Reel's iconic bottom display text (100% platonic) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-8 text-center"
        >
          <p className="font-display font-black text-2xl sm:text-4xl text-[#b81d33] tracking-wide uppercase">
            Best Friends Forever ✨
          </p>
          <p className="font-script text-xl sm:text-2xl text-[#6d5258]">
            (and officially stuck surviving engineering &amp; attendance together!)
          </p>
        </motion.div>

        {/* Next CTA */}
        <div className="mt-7 flex justify-center sm:justify-end pt-5 border-t-2 border-dashed border-[#b81d33]/20">
          <button
            type="button"
            onClick={() => {
              playPopSound(soundEnabled);
              onNext();
            }}
            className="reel-btn-primary w-full sm:w-auto px-7 py-3.5 rounded-full font-display font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            Cat &amp; Cake Play Zone
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </motion.div>

      {/* Memory Detail Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
            className="fixed inset-0 z-50 bg-[#3a2428]/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.88, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#fffcf8] border-[3px] border-[#59111b] rounded-3xl p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveMemory(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#f9d8df] text-[#8f1426] flex items-center justify-center cursor-pointer hover:bg-[#f2849e] hover:text-white transition"
                aria-label="Close memory note"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full bg-[#ffd166] border border-[#59111b]/30 text-[#3a2428]">
                <Sparkles className="w-3.5 h-3.5" />
                {activeMemory.tag}
              </span>
              <h3 className="font-display font-black text-2xl text-[#b81d33] mt-3">
                {activeMemory.title}
              </h3>
              <p className="font-hand text-2xl text-[#3a2428] mt-3 leading-snug bg-[#fbf2ec] p-4 rounded-xl border border-dashed border-[#b81d33]/30">
                &ldquo;{activeMemory.note}&rdquo;
              </p>
              <p className="text-xs text-[#6d5258] mt-3">
                You can also use &ldquo;Add Photo&rdquo; on any Polaroid card to place real photos right inside the scrapbook!
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
