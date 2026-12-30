import type { ReactNode } from "react";

interface SectionHeaderProps {
  indexLabel: string;
  title: string;
  subtitle: string;
  badgeText?: string;
  badgeTone?: "main" | "green" | "yellow" | "red";
  rightSlot?: ReactNode;
}

const BADGE_TONE_CLASS: Record<NonNullable<SectionHeaderProps["badgeTone"]>, string> = {
  main: "bg-[#5294ff] text-black",
  green: "bg-[#05e17a] text-black",
  yellow: "bg-[#facc00] text-black",
  red: "bg-[#ff4d50] text-white",
};

export function SectionHeader({
  indexLabel,
  title,
  subtitle,
  badgeText,
  badgeTone = "main",
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="neo-tag bg-black text-white">{indexLabel}</span>
          {badgeText ? (
            <span className={`neo-tag ${BADGE_TONE_CLASS[badgeTone]}`}>{badgeText}</span>
          ) : null}
        </div>
        <h2 className="text-xl font-extrabold tracking-tight text-black sm:text-2xl">
          {title}
        </h2>
        <p className="max-w-3xl text-sm font-medium text-slate-800">{subtitle}</p>
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </div>
  );
}
