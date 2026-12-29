import './LivingBotanicalAtmosphere.css';

const FLOATING_LEAVES = [
  { id: 1, left: '8%', top: '18%', size: 26, duration: '24s', delay: '0s' },
  { id: 2, left: '88%', top: '24%', size: 22, duration: '28s', delay: '-6s' },
  { id: 3, left: '16%', top: '62%', size: 20, duration: '26s', delay: '-11s' },
  { id: 4, left: '78%', top: '58%', size: 24, duration: '30s', delay: '-4s' },
  { id: 5, left: '48%', top: '34%', size: 18, duration: '25s', delay: '-14s' },
  { id: 6, left: '62%', top: '80%', size: 21, duration: '29s', delay: '-9s' },
];

const GOLD_PARTICLES = [
  { id: 1, left: '12%', top: '28%', size: 5, duration: '19s', delay: '-2s' },
  { id: 2, left: '28%', top: '76%', size: 4, duration: '23s', delay: '-8s' },
  { id: 3, left: '42%', top: '16%', size: 6, duration: '21s', delay: '-5s' },
  { id: 4, left: '56%', top: '52%', size: 4, duration: '26s', delay: '-12s' },
  { id: 5, left: '72%', top: '22%', size: 5, duration: '20s', delay: '-3s' },
  { id: 6, left: '84%', top: '70%', size: 4, duration: '24s', delay: '-10s' },
  { id: 7, left: '34%', top: '44%', size: 5, duration: '22s', delay: '-15s' },
  { id: 8, left: '92%', top: '42%', size: 4, duration: '25s', delay: '-7s' },
];

export default function LivingBotanicalAtmosphere() {
  return (
    <div className="botanical-atmo" aria-hidden="true">
      {FLOATING_LEAVES.map((leaf) => (
        <svg
          key={`leaf-${leaf.id}`}
          className="botanical-atmo__leaf"
          width={leaf.size}
          height={leaf.size}
          viewBox="0 0 32 32"
          fill="none"
          style={{
            left: leaf.left,
            top: leaf.top,
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
          }}
        >
          <path
            d="M6 6C17 6.5 25.5 13 27 26C14 25 7.5 17 6 6Z"
            fill="rgba(217, 182, 91, 0.24)"
            stroke="rgba(63, 80, 28, 0.22)"
            strokeWidth="1"
          />
          <path
            d="M9 9C14.5 14 19.5 19 25 24.5"
            stroke="rgba(63, 80, 28, 0.2)"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </svg>
      ))}

      {GOLD_PARTICLES.map((dot) => (
        <span
          key={`dot-${dot.id}`}
          className="botanical-atmo__particle"
          style={{
            left: dot.left,
            top: dot.top,
            width: `${dot.size}px`,
            height: `${dot.size}px`,
            animationDuration: dot.duration,
            animationDelay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}
