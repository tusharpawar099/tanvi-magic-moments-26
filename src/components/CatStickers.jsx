import React from 'react';

/**
 * Circular framed cute cat stickers inspired by the Instagram Reel's meme-cat aesthetic,
 * rendered as crisp original vector illustrations.
 */
export function PeekingCatSticker({ className = 'w-40 h-40' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-label="Cute peeking cat sticker">
      <defs>
        <radialGradient id="stickerBg1" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff8f3" />
          <stop offset="100%" stopColor="#f8dce2" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="102" fill="url(#stickerBg1)" stroke="#59111b" strokeWidth="4" />
      <circle cx="110" cy="110" r="92" fill="none" stroke="#b81d33" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.45" />

      {/* Tiny party sparkles */}
      <path d="M44 62 L48 72 L58 76 L48 80 L44 90 L40 80 L30 76 L40 72 Z" fill="#ffd166" stroke="#59111b" strokeWidth="1.5" />
      <circle cx="172" cy="56" r="5" fill="#f2849e" />
      <circle cx="182" cy="70" r="3.5" fill="#6bcb77" />

      {/* Ears */}
      <path d="M58 106 L52 52 L92 78 Z" fill="#f4d8c8" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M64 96 L60 64 L84 80 Z" fill="#f5a7b8" />
      <path d="M162 106 L168 52 L128 78 Z" fill="#f4d8c8" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M156 96 L160 64 L136 80 Z" fill="#f5a7b8" />

      {/* Chubby cat head */}
      <ellipse cx="110" cy="128" rx="64" ry="54" fill="#fffaf6" stroke="#3a2428" strokeWidth="3.5" />
      {/* Forehead stripes */}
      <path d="M100 78 Q110 92 106 96 M110 76 Q110 92 110 98 M120 78 Q110 92 114 96" stroke="#c79e8d" strokeWidth="3" strokeLinecap="round" fill="none" />

      {/* Big sparkling eyes */}
      <circle cx="85" cy="122" r="11" fill="#2d1d20" />
      <circle cx="81" cy="118" r="4" fill="#ffffff" />
      <circle cx="89" cy="126" r="2" fill="#ffffff" />

      <circle cx="135" cy="122" r="11" fill="#2d1d20" />
      <circle cx="131" cy="118" r="4" fill="#ffffff" />
      <circle cx="139" cy="126" r="2" fill="#ffffff" />

      {/* Rosy cheeks */}
      <ellipse cx="67" cy="135" rx="10" ry="6" fill="#f9a8b8" opacity="0.65" />
      <ellipse cx="153" cy="135" rx="10" ry="6" fill="#f9a8b8" opacity="0.65" />

      {/* Cute nose + ":3" smile */}
      <polygon points="105,134 115,134 110,140" fill="#e85d75" />
      <path d="M98 143 Q104 150 110 142 Q116 150 122 143" fill="none" stroke="#3a2428" strokeWidth="3" strokeLinecap="round" />

      {/* Whiskers */}
      <path d="M46 126 L64 129 M44 137 L64 136" stroke="#3a2428" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M174 126 L156 129 M176 137 L156 136" stroke="#3a2428" strokeWidth="2.4" strokeLinecap="round" />

      {/* Little paws */}
      <ellipse cx="82" cy="178" rx="14" ry="10" fill="#fffaf6" stroke="#3a2428" strokeWidth="3" />
      <ellipse cx="138" cy="178" rx="14" ry="10" fill="#fffaf6" stroke="#3a2428" strokeWidth="3" />
    </svg>
  );
}

export function GrumpyCatSticker({ className = 'w-40 h-40' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-label="Dramatic grumpy cat sticker">
      <defs>
        <radialGradient id="stickerBgGrumpy" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff0f2" />
          <stop offset="100%" stopColor="#f5c0cb" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="102" fill="url(#stickerBgGrumpy)" stroke="#59111b" strokeWidth="4" />

      {/* Comic shock lines */}
      <path d="M32 58 L46 68 M188 58 L174 68 M110 22 L110 38" stroke="#b81d33" strokeWidth="3.5" strokeLinecap="round" />

      {/* Ears */}
      <path d="M56 105 L48 56 L90 78 Z" fill="#e9e2dc" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M164 105 L172 56 L130 78 Z" fill="#e9e2dc" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />

      {/* Head */}
      <ellipse cx="110" cy="130" rx="64" ry="52" fill="#f7f2ee" stroke="#3a2428" strokeWidth="3.5" />

      {/* Angry furrowed eyebrows */}
      <path d="M68 104 L96 116" stroke="#3a2428" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M152 104 L124 116" stroke="#3a2428" strokeWidth="4.5" strokeLinecap="round" />

      {/* Side-eye glare */}
      <circle cx="84" cy="124" r="9.5" fill="#2d1d20" />
      <circle cx="87" cy="121" r="3" fill="#ffffff" />
      <circle cx="136" cy="124" r="9.5" fill="#2d1d20" />
      <circle cx="139" cy="121" r="3" fill="#ffffff" />

      {/* Nose & dramatic frown */}
      <polygon points="105,134 115,134 110,140" fill="#c94b63" />
      <path d="M95 152 Q110 140 125 152" fill="none" stroke="#3a2428" strokeWidth="3.2" strokeLinecap="round" />

      {/* Whiskers */}
      <path d="M48 130 L66 132 M48 141 L66 139" stroke="#3a2428" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M172 130 L154 132 M172 141 L154 139" stroke="#3a2428" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function PartyCatSticker({ className = 'w-40 h-40' }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-label="Happy birthday party cat sticker">
      <defs>
        <radialGradient id="stickerBgParty" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fffaf2" />
          <stop offset="100%" stopColor="#fde2cf" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="110" r="102" fill="url(#stickerBgParty)" stroke="#59111b" strokeWidth="4" />

      {/* Ears */}
      <path d="M58 112 L52 64 L90 86 Z" fill="#ffe5d0" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />
      <path d="M162 112 L168 64 L130 86 Z" fill="#ffe5d0" stroke="#3a2428" strokeWidth="3.5" strokeLinejoin="round" />

      {/* Birthday Party Hat */}
      <polygon points="110,24 85,84 135,84" fill="#b81d33" stroke="#59111b" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M95 62 L125 62 M101 46 L119 46" stroke="#ffd166" strokeWidth="4" strokeLinecap="round" />
      <circle cx="110" cy="22" r="8" fill="#ffd166" stroke="#59111b" strokeWidth="2.5" />

      {/* Head */}
      <ellipse cx="110" cy="134" rx="62" ry="50" fill="#fffaf6" stroke="#3a2428" strokeWidth="3.5" />

      {/* Happy curved eyes (^ ^) */}
      <path d="M74 128 Q85 114 96 128" fill="none" stroke="#3a2428" strokeWidth="4" strokeLinecap="round" />
      <path d="M124 128 Q135 114 146 128" fill="none" stroke="#3a2428" strokeWidth="4" strokeLinecap="round" />

      {/* Rosy cheeks */}
      <ellipse cx="68" cy="140" rx="10" ry="6" fill="#f9a8b8" opacity="0.7" />
      <ellipse cx="152" cy="140" rx="10" ry="6" fill="#f9a8b8" opacity="0.7" />

      {/* Open happy mouth */}
      <polygon points="105,137 115,137 110,143" fill="#e85d75" />
      <path d="M98 147 Q110 163 122 147 Z" fill="#e85d75" stroke="#3a2428" strokeWidth="2.8" strokeLinejoin="round" />

      {/* Confetti accents */}
      <circle cx="42" cy="74" r="5" fill="#6bcb77" />
      <circle cx="178" cy="78" r="5" fill="#4ea8de" />
      <rect x="44" y="152" width="9" height="9" rx="2" transform="rotate(20 48 156)" fill="#ffd166" />
      <rect x="166" y="148" width="9" height="9" rx="2" transform="rotate(-18 170 152)" fill="#f2849e" />
    </svg>
  );
}

export function CakeCatSticker({ className = 'w-60 h-52' }) {
  return (
    <svg viewBox="0 0 280 245" className={className} aria-label="Cute cat holding a birthday cake">
      <defs>
        <radialGradient id="cakeCatBg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#fff9f4" />
          <stop offset="100%" stopColor="#fde0e6" />
        </radialGradient>
      </defs>

      {/* Rounded sticker frame */}
      <rect x="14" y="14" width="252" height="218" rx="32" fill="url(#cakeCatBg)" stroke="#59111b" strokeWidth="3.5" />
      <rect x="22" y="22" width="236" height="202" rx="26" fill="none" stroke="#b81d33" strokeWidth="1.6" strokeDasharray="6 6" opacity="0.4" />

      {/* Festive sparkles & confetti dots */}
      <path d="M44 52 L48 61 L57 64 L48 67 L44 76 L40 67 L31 64 L40 61 Z" fill="#ffd166" stroke="#59111b" strokeWidth="1.5" />
      <path d="M234 48 L237 55 L244 58 L237 61 L234 68 L231 61 L224 58 L231 55 Z" fill="#f2849e" stroke="#59111b" strokeWidth="1.4" />
      <circle cx="56" cy="186" r="4.5" fill="#6bcb77" />
      <circle cx="226" cy="184" r="4.5" fill="#4ea8de" />
      <circle cx="218" cy="96" r="4" fill="#ffd166" />

      {/* Party Hat */}
      <polygon points="140,18 118,62 162,62" fill="#b81d33" stroke="#59111b" strokeWidth="3" strokeLinejoin="round" />
      <path d="M126 46 L154 46 M132 34 L148 34" stroke="#ffd166" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="140" cy="17" r="7" fill="#ffd166" stroke="#59111b" strokeWidth="2.5" />

      {/* Cat Ears */}
      <path d="M94 94 L84 52 L118 70 Z" fill="#ffe6d4" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M96 86 L91 63 L112 73 Z" fill="#f7a8b8" />
      <path d="M186 94 L196 52 L162 70 Z" fill="#ffe6d4" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M184 86 L189 63 L168 73 Z" fill="#f7a8b8" />

      {/* Cat Head & Chubby Body */}
      <path d="M84 198 C84 148 104 134 140 134 C176 134 196 148 196 198 Z" fill="#fffaf6" stroke="#3a2428" strokeWidth="3.2" />
      <ellipse cx="140" cy="102" rx="52" ry="42" fill="#fffaf6" stroke="#3a2428" strokeWidth="3.2" />

      {/* Forehead stripes */}
      <path d="M132 64 Q140 74 137 78 M140 62 Q140 74 140 80 M148 64 Q140 74 143 78" stroke="#c79e8d" strokeWidth="2.6" strokeLinecap="round" fill="none" />

      {/* Big happy eyes */}
      <circle cx="120" cy="99" r="8.5" fill="#2d1d20" />
      <circle cx="117" cy="96" r="3" fill="#ffffff" />
      <circle cx="160" cy="99" r="8.5" fill="#2d1d20" />
      <circle cx="157" cy="96" r="3" fill="#ffffff" />

      {/* Rosy cheeks & ":3" smile */}
      <ellipse cx="105" cy="109" rx="8" ry="4.5" fill="#f9a8b8" opacity="0.7" />
      <ellipse cx="175" cy="109" rx="8" ry="4.5" fill="#f9a8b8" opacity="0.7" />
      <polygon points="136,108 144,108 140,113" fill="#e85d75" />
      <path d="M130 116 Q135 122 140 115 Q145 122 150 116" fill="none" stroke="#3a2428" strokeWidth="2.8" strokeLinecap="round" />

      {/* Whiskers */}
      <path d="M82 102 L98 104 M80 111 L98 110" stroke="#3a2428" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M198 102 L182 104 M200 111 L182 110" stroke="#3a2428" strokeWidth="2.2" strokeLinecap="round" />

      {/* Birthday Cake held in front */}
      {/* Plate */}
      <ellipse cx="140" cy="198" rx="52" ry="9" fill="#f9d8df" stroke="#59111b" strokeWidth="2.6" />
      {/* Cake body */}
      <rect x="100" y="156" width="80" height="40" rx="10" fill="#ffd6de" stroke="#59111b" strokeWidth="2.8" />
      {/* Cake frosting drip */}
      <path
        d="M100 166 Q110 178 120 166 Q130 178 140 166 Q150 178 160 166 Q170 178 180 166 L180 156 L100 156 Z"
        fill="#fffaf6"
        stroke="#59111b"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      {/* Cake sprinkles */}
      <circle cx="116" cy="184" r="3" fill="#b81d33" />
      <circle cx="140" cy="186" r="3" fill="#6bcb77" />
      <circle cx="164" cy="183" r="3" fill="#ffd166" />

      {/* Lit Candle on Cake */}
      <rect x="136" y="132" width="8" height="24" rx="3" fill="#4ea8de" stroke="#59111b" strokeWidth="2.2" />
      <line x1="140" y1="127" x2="140" y2="132" stroke="#3a2428" strokeWidth="2.2" strokeLinecap="round" />
      <g className="animate-flicker">
        <ellipse cx="140" cy="120" rx="6" ry="9" fill="#ffd166" opacity="0.5" />
        <path d="M140 111 C145 117 144 126 140 127 C136 126 135 117 140 111 Z" fill="#ff9f1c" stroke="#b81d33" strokeWidth="1.2" />
        <path d="M140 116 C142.5 119 142 124 140 125 C138 124 137.5 119 140 116 Z" fill="#fff3b0" />
      </g>

      {/* Little Cat Paws holding the cake plate */}
      <ellipse cx="98" cy="188" rx="12" ry="9" fill="#fffaf6" stroke="#3a2428" strokeWidth="2.8" />
      <ellipse cx="182" cy="188" rx="12" ry="9" fill="#fffaf6" stroke="#3a2428" strokeWidth="2.8" />
    </svg>
  );
}

export function HighFiveCatsSticker({ className = 'w-52 h-44' }) {
  return (
    <svg viewBox="0 0 280 210" className={className} aria-label="Two best friend cats high-fiving">
      <rect x="12" y="12" width="256" height="186" rx="28" fill="#fff9f4" stroke="#59111b" strokeWidth="3.5" />
      <rect x="20" y="20" width="240" height="170" rx="22" fill="none" stroke="#f2849e" strokeWidth="1.8" strokeDasharray="6 6" />

      {/* High-five sparkle burst in center */}
      <path
        d="M140 40 L145 55 L160 56 L148 66 L152 80 L140 71 L128 80 L132 66 L120 56 L135 55 Z"
        fill="#ffd166"
        stroke="#59111b"
        strokeWidth="2"
      />
      <path d="M122 44 L112 32 M158 44 L168 32 M140 32 L140 22" stroke="#b81d33" strokeWidth="3" strokeLinecap="round" />

      {/* Left Cat (Cream) */}
      <path d="M46 172 C46 128 60 112 82 112 C104 112 114 128 114 172 Z" fill="#ffe6d4" stroke="#3a2428" strokeWidth="3.2" />
      <path d="M52 94 L48 64 L72 80 Z" fill="#ffe6d4" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M108 94 L112 64 L88 80 Z" fill="#ffe6d4" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="80" cy="106" r="32" fill="#fffaf6" stroke="#3a2428" strokeWidth="3.2" />
      <path d="M64 104 Q70 96 76 104 M84 104 Q90 96 96 104" fill="none" stroke="#3a2428" strokeWidth="3" strokeLinecap="round" />
      <path d="M74 116 Q80 123 86 116" fill="none" stroke="#3a2428" strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="62" cy="112" rx="5.5" ry="3.5" fill="#f9a8b8" />
      <ellipse cx="98" cy="112" rx="5.5" ry="3.5" fill="#f9a8b8" />
      {/* Raised paw */}
      <path d="M104 130 L133 88" stroke="#3a2428" strokeWidth="14" strokeLinecap="round" />
      <path d="M104 130 L133 88" stroke="#fffaf6" strokeWidth="8.5" strokeLinecap="round" />

      {/* Right Cat (Soft Calico/Grey) */}
      <path d="M166 172 C166 128 176 112 198 112 C220 112 234 128 234 172 Z" fill="#e7e4f2" stroke="#3a2428" strokeWidth="3.2" />
      <path d="M172 94 L168 64 L192 80 Z" fill="#e7e4f2" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <path d="M228 94 L232 64 L208 80 Z" fill="#e7e4f2" stroke="#3a2428" strokeWidth="3.2" strokeLinejoin="round" />
      <circle cx="200" cy="106" r="32" fill="#fbfaff" stroke="#3a2428" strokeWidth="3.2" />
      <path d="M184 104 Q190 96 196 104 M204 104 Q210 96 216 104" fill="none" stroke="#3a2428" strokeWidth="3" strokeLinecap="round" />
      <path d="M194 116 Q200 123 206 116" fill="none" stroke="#3a2428" strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx="182" cy="112" rx="5.5" ry="3.5" fill="#f9a8b8" />
      <ellipse cx="218" cy="112" rx="5.5" ry="3.5" fill="#f9a8b8" />
      {/* Raised paw */}
      <path d="M176 130 L147 88" stroke="#3a2428" strokeWidth="14" strokeLinecap="round" />
      <path d="M176 130 L147 88" stroke="#fbfaff" strokeWidth="8.5" strokeLinecap="round" />

      {/* Floating stars & sparkles */}
      <circle cx="34" cy="48" r="4" fill="#6bcb77" />
      <circle cx="246" cy="48" r="4" fill="#4ea8de" />
      <circle cx="38" cy="164" r="3.5" fill="#ffd166" />
      <circle cx="242" cy="164" r="3.5" fill="#f2849e" />
    </svg>
  );
}
