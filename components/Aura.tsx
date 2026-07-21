export default function Aura({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute -z-10 animate-glow rounded-full blur-3xl ${className}`}
    />
  );
}
