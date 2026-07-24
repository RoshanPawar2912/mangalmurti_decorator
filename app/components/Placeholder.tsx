// A tasteful gradient placeholder tile used until real photos arrive.
// Looks intentional, carries a label, and keeps a fixed aspect ratio so
// swapping in real <Image> components later causes no layout shift.

export function Placeholder({
  label,
  gradient,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  label: string;
  gradient: string; // e.g. "from-rose-400 to-pink-500"
  className?: string;
  ratio?: string;
}) {
  return (
    <div
      className={`relative ${ratio} w-full overflow-hidden rounded-2xl bg-gradient-to-br ${gradient} ${className}`}
    >
      {/* subtle dotted texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
        aria-hidden
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <BalloonGlyph />
        <span className="text-sm font-medium text-white/95 drop-shadow-sm">
          {label}
        </span>
        <span className="text-[11px] font-medium uppercase tracking-wider text-white/70">
          Photo coming soon
        </span>
      </div>
    </div>
  );
}

function BalloonGlyph() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      className="text-white/90 drop-shadow"
      aria-hidden
    >
      <path
        d="M12 3c3 0 5 2.4 5 5.5S14.5 15 12 15s-5-3-5-6.5S9 3 12 3z"
        fill="currentColor"
        opacity="0.95"
      />
      <path
        d="M12 15c-.4.6-1 1-1 1.6 0 .7.6 1 1 1.4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
