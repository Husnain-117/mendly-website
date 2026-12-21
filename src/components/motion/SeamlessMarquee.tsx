"use client";

export default function SeamlessMarquee({
  items,
  dark = true,
}: {
  items: string[];
  dark?: boolean;
}) {
  const repeated = [...items, ...items];

  return (
    <div
      className={`relative w-full overflow-x-hidden border-t py-4 ${
        dark
          ? "border-[#E5F0EB]/15 bg-[#133428]/90 text-[#E5F0EB]"
          : "border-[#133428]/10 bg-[#E5F0EB] text-[#133428]"
      }`}
    >
      <div className="hero-trust-viewport w-full">
        <div className="hero-trust-track flex w-max items-center gap-8 py-1">
          {repeated.map((label, idx) => (
            <span
              key={`${label}-${idx}`}
              className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-xs font-medium leading-relaxed tracking-wide sm:text-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#E0A93B]" />
              <span>{label}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}