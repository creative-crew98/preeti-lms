export default function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] ${
        light ? "text-gold" : "text-gold"
      }`}
    >
      <span className="h-px w-6 bg-gold" />
      {children}
    </span>
  );
}
