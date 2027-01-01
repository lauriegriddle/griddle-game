'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// ---- Easy settings ----
// Party look and banner last through January 1, then winter snow takes over
const PARTY_ENDS = new Date('2027-01-02T00:00:00-05:00');
const STYLE = new Date() < PARTY_ENDS ? 'anniversary' : 'winter';
const HOW_MANY = 80;         // fewer = calmer, more = snowier
const TURN_OFF_ON = new Date('2027-01-08T00:00:00-05:00'); // stops by itself

const THEMES = {
  anniversary: {
    shapes: ['■', '●', '▲', '★', '■', '●', '▲', '★', '🎉', '🥞', '🎂'],
    colors: ['#d97706', '#f59e0b', '#dc2626', '#7c3aed', '#2563eb', '#db2777'],
  },
  christmas: {
    shapes: ['❄', '❅', '❆', '❄', '❅', '❆', '❄', '❅', '🎄', '🎁'],
    colors: ['#60a5fa', '#93c5fd', '#3b82f6'],
  },
  winter: {
    shapes: ['❄', '❅', '❆', '●'],
    colors: ['#93c5fd', '#60a5fa', '#bfdbfe'],
  },
};

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export default function Snowfall() {
  const pathname = usePathname();
  const [flakes, setFlakes] = useState([]);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    setShowBanner(new Date() < TURN_OFF_ON);
  }, []);

  // Build the flakes after the page loads (avoids hydration errors)
  useEffect(() => {
    if (new Date() >= TURN_OFF_ON) return;
    const theme = THEMES[STYLE];
    setFlakes(
      Array.from({ length: HOW_MANY }, () => ({
        shape: pick(theme.shapes),
        color: pick(theme.colors),
        left: Math.random() * 100,
        size: 8 + Math.random() * 10,
        duration: 9 + Math.random() * 10,
        delay: -Math.random() * 19,
        drift: Math.random() * 80 - 40,
      }))
    );
  }, []);

  // Home page only
  if (pathname !== '/' || flakes.length === 0) return null;

  return (
    <>
    {showBanner && (
      <div
        role="status"
        style={{
          position: 'fixed', bottom: 16, left: 16, right: 16, margin: '0 auto',
          maxWidth: 420, zIndex: 40, display: 'flex', alignItems: 'center', gap: 8,
          padding: '12px 16px', borderRadius: 16, border: '2px solid #f59e0b',
          background: '#fffbeb', color: '#92400e', fontFamily: 'Georgia, serif',
          fontWeight: 'bold', textAlign: 'center', boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
        }}
      >
        <span style={{ flex: 1 }}>🎂 Happy 1st Birthday, Letter Griddle! 🥞</span>
        <button
          onClick={() => setShowBanner(false)}
          aria-label="Close birthday message"
          style={{ fontSize: 22, padding: '0 6px', cursor: 'pointer' }}
        >
          ×
        </button>
      </div>
    )}
    <div className="griddle-snow" aria-hidden="true">
      {flakes.map((f, i) => (
        <span
          key={i}
          style={{
            left: `${f.left}%`,
            color: f.color,
            fontSize: `${f.size}px`,
            animationDuration: `${f.duration}s`,
            animationDelay: `${f.delay}s`,
            '--drift': `${f.drift}px`,
          }}
        >
          {f.shape}
        </span>
      ))}
      <style>{`
        .griddle-snow {
          position: fixed;
          inset: 0;
          overflow: hidden;
          pointer-events: none; /* clicks pass straight through to the game */
          z-index: 30;          /* below your pop-up windows */
        }
        .griddle-snow span {
          position: absolute;
          top: -24px;
          opacity: 0.6;
          animation: griddle-fall linear infinite;
        }
        @keyframes griddle-fall {
          to { transform: translate(var(--drift), 105vh) rotate(360deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .griddle-snow { display: none; }
        }
      `}</style>
    </div>
    </>
  );
}