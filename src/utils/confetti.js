import confetti from 'canvas-confetti';

const FESTIVE_COLORS = [
  '#b81d33',
  '#f2849e',
  '#ffd166',
  '#6bcb77',
  '#4ea8de',
  '#ff9f1c',
];

export function fireBirthdayBurst() {
  confetti({
    particleCount: 75,
    spread: 72,
    origin: { y: 0.62 },
    colors: FESTIVE_COLORS,
    ticks: 210,
  });
}

export function firePopConfetti(xRatio = 0.5, yRatio = 0.5, color = '#f2849e') {
  confetti({
    particleCount: 24,
    spread: 55,
    startVelocity: 24,
    scalar: 0.85,
    origin: { x: xRatio, y: yRatio },
    colors: [color, '#ffd166', '#b81d33', '#ffffff'],
  });
}

export function fireGrandFinale() {
  const duration = 2200;
  const end = Date.now() + duration;

  confetti({
    particleCount: 95,
    spread: 95,
    origin: { y: 0.58 },
    colors: FESTIVE_COLORS,
  });

  const frame = () => {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 58,
      origin: { x: 0, y: 0.68 },
      colors: FESTIVE_COLORS,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 58,
      origin: { x: 1, y: 0.68 },
      colors: FESTIVE_COLORS,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  };

  requestAnimationFrame(frame);
}
