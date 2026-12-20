const items = [
  { type: 'chinar', left: '6%', size: 22, delay: '0s', duration: '18s', opacity: 0.28 },
  { type: 'saffron', left: '14%', size: 18, delay: '3s', duration: '14s', opacity: 0.45 },
  { type: 'chinar', left: '26%', size: 18, delay: '6s', duration: '21s', opacity: 0.22 },
  { type: 'saffron', left: '38%', size: 16, delay: '1.5s', duration: '16s', opacity: 0.4 },
  { type: 'chinar', left: '52%', size: 26, delay: '9s', duration: '23s', opacity: 0.25 },
  { type: 'saffron', left: '64%', size: 20, delay: '4.5s', duration: '15s', opacity: 0.42 },
  { type: 'chinar', left: '76%', size: 20, delay: '2s', duration: '19s', opacity: 0.26 },
  { type: 'saffron', left: '86%', size: 15, delay: '7.5s', duration: '17s', opacity: 0.38 },
  { type: 'chinar', left: '93%', size: 24, delay: '5s', duration: '22s', opacity: 0.22 },
  { type: 'saffron', left: '46%', size: 14, delay: '11s', duration: '13s', opacity: 0.35 }
];

export function KashmirAtmosphere() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <style>{`
        @keyframes ayuwaDrift {
          0% {
            transform: translate3d(0, -10vh, 0) rotate(0deg);
            opacity: 0;
          }
          12% {
            opacity: var(--item-opacity, 0.3);
          }
          50% {
            transform: translate3d(28px, 50vh, 0) rotate(140deg);
          }
          88% {
            opacity: var(--item-opacity, 0.3);
          }
          100% {
            transform: translate3d(-18px, 110vh, 0) rotate(320deg);
            opacity: 0;
          }
        }
        .ayuwa-drift {
          position: absolute;
          top: -8%;
          animation-name: ayuwaDrift;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }
      `}</style>

      {items.map((item, idx) => (
        <div
          key={idx}
          className="ayuwa-drift"
          style={{
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
            ['--item-opacity' as string]: item.opacity
          }}
        >
          {item.type === 'chinar' ? (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_0_8px_rgba(201,164,92,0.35)]"
            >
              <path
                d="M12 2L13.8 7.6L19 5.5L16.2 10.6L21.5 12L15.8 14.2L17.6 19.2L12.7 16.5L12 22L11.3 16.5L6.4 19.2L8.2 14.2L2.5 12L7.8 10.6L5 5.5L10.2 7.6L12 2Z"
                fill="#B84A27"
                fillOpacity="0.85"
                stroke="#C9A45C"
                strokeWidth="0.6"
              />
            </svg>
          ) : (
            <svg
              width={item.size}
              height={item.size}
              viewBox="0 0 24 24"
              fill="none"
              className="drop-shadow-[0_0_6px_rgba(201,164,92,0.5)]"
            >
              <path
                d="M4 20C9 15 11 11 13 4C15 10 17 14 20 18"
                stroke="#C92A2A"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M13 4C13.5 3 14.5 2.5 15.5 2.5"
                stroke="#C9A45C"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      ))}
    </div>
  );
}
