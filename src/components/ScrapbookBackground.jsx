import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const FLOATING_ITEMS = [
  { id: 1, type: 'star', color: '#ffd166', top: '10%', left: '8%', size: 22 },
  { id: 2, type: 'dot', color: '#f2849e', top: '18%', left: '88%', size: 14 },
  { id: 3, type: 'sparkle', color: '#b81d33', top: '34%', left: '5%', size: 18 },
  { id: 4, type: 'star', color: '#6bcb77', top: '52%', left: '92%', size: 20 },
  { id: 5, type: 'dot', color: '#4ea8de', top: '72%', left: '10%', size: 12 },
  { id: 6, type: 'sparkle', color: '#ff9f1c', top: '84%', left: '85%', size: 22 },
  { id: 7, type: 'star', color: '#f2849e', top: '24%', left: '22%', size: 14 },
  { id: 8, type: 'dot', color: '#ffd166', top: '65%', left: '78%', size: 15 },
];

export default function ScrapbookBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.bg-float-doodle').forEach((el, idx) => {
        gsap.to(el, {
          y: idx % 2 === 0 ? -14 : 14,
          x: idx % 3 === 0 ? 8 : -8,
          rotation: idx % 2 === 0 ? 12 : -12,
          duration: 3.2 + (idx % 3) * 0.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: idx * 0.25,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Soft decorative corner paper tape / watercolor rings */}
      <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#f9c6d3]/30 blur-3xl" />
      <div className="absolute -bottom-28 -right-20 w-80 h-80 rounded-full bg-[#fde0be]/40 blur-3xl" />

      {FLOATING_ITEMS.map((item) => (
        <div
          key={item.id}
          className="bg-float-doodle absolute opacity-70"
          style={{ top: item.top, left: item.left }}
        >
          {item.type === 'star' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
              <path d="M12 2L14.8 8.5L22 9.3L16.5 14L18.2 21L12 17.3L5.8 21L7.5 14L2 9.3L9.2 8.5L12 2Z" />
            </svg>
          )}
          {item.type === 'sparkle' && (
            <svg width={item.size} height={item.size} viewBox="0 0 24 24" fill={item.color}>
              <path d="M12 1L14.4 9.6L23 12L14.4 14.4L12 23L9.6 14.4L1 12L9.6 9.6L12 1Z" />
            </svg>
          )}
          {item.type === 'dot' && (
            <div
              className="rounded-full"
              style={{
                width: item.size,
                height: item.size,
                backgroundColor: item.color,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
