import './Background.css';

const PARTICLES = [
  { top: '12%', left: '14%', delay: '0s', size: 5 },
  { top: '22%', left: '78%', delay: '1.2s', size: 6 },
  { top: '34%', left: '26%', delay: '0.6s', size: 4 },
  { top: '48%', left: '88%', delay: '2.1s', size: 5 },
  { top: '18%', left: '52%', delay: '1.7s', size: 4 },
  { top: '62%', left: '10%', delay: '0.9s', size: 6 },
  { top: '74%', left: '72%', delay: '1.5s', size: 5 },
  { top: '42%', left: '64%', delay: '2.4s', size: 4 },
];

export default function Background() {
  return (
    <div className="ambient-background" aria-hidden="true">
      <div className="ambient-radial" />
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="floating-particle"
          style={{
            top: p.top,
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: p.delay,
          }}
        />
      ))}
    </div>
  );
}
