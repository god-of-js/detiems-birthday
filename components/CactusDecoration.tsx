
function Cactus({ className, rotate }: { className: string; rotate: string }) {
  return (
    <svg
      viewBox="0 0 72 96"
      className={`absolute text-cactus opacity-55 ${className}`}
      style={{ transform: `rotate(${rotate})` }}
      aria-hidden="true"
    >
      <path
        d="M26 74c.5-22 1-40 2.2-52C29.6 8 42 7 43.8 22c1 8 1.4 20 1.6 32"
        fill="currentColor"
      />
      <path d="M27 48c-11-5-16 6-9 14 5 6 12 4 16 0" fill="currentColor" />
      <path d="M44 40c11-6 16 5 9 13-5 6-11 5-16 1" fill="currentColor" />
      <ellipse cx="36" cy="82" rx="14" ry="8" fill="currentColor" />
      <circle cx="32" cy="26" r="1.5" fill="#2F4A2C" />
      <circle cx="41" cy="26" r="1.5" fill="#2F4A2C" />
      <path
        d="M33 31.5c2 1.8 5.8 1.8 8 0"
        stroke="#2F4A2C"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CactusDecoration() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <Cactus
        className="top-[8%] left-[3.5%] w-20 h-auto sm:w-24"
        rotate="-8deg"
      />

      <Cactus
        className="top-[46%] right-[3%] w-16 h-auto sm:w-20"
        rotate="10deg"
      />

      <Cactus
        className="bottom-[9%] left-[6%] w-16 h-auto sm:w-20"
        rotate="5deg"
      />
    </div>
  );
}
