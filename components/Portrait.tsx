export default function Portrait({
  className = "",
  tone = "lilac",
}: {
  className?: string;
  tone?: "lilac" | "blush" | "gold";
}) {
  const tones: Record<string, string> = {
    lilac: "from-lilac-soft via-cream-2 to-blush",
    blush: "from-blush via-cream-2 to-lilac-soft",
    gold: "from-gold-soft via-cream-2 to-lilac-soft",
  };

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 400 500"
        preserveAspectRatio="xMidYMax slice"
        aria-hidden
      >
        <path
          d="M200 60c58 0 96 46 96 108 0 40-14 70-34 92 62 24 104 76 112 152H26c8-76 50-128 112-152-20-22-34-52-34-92 0-62 38-108 96-108Z"
          fill="var(--ink)"
          fillOpacity="0.08"
        />
        <circle cx="200" cy="150" r="58" fill="var(--ink)" fillOpacity="0.1" />
      </svg>
      <div className="absolute -right-6 -top-6 h-28 w-28 bg-white/30 blur-2xl" />
      <div className="absolute -left-8 bottom-10 h-24 w-24 bg-gold/20 blur-2xl" />
    </div>
  );
}
