import Card from "@/components/ui/Card";
import StaffingCount from "./StaffingCount";

export interface CoverageRequestCardProps {
  shiftLabel: string;
  reason?: string;
  filled: number;
  capacity: number;
  action?: React.ReactNode;
}

export default function CoverageRequestCard({ shiftLabel, reason, filled, capacity, action }: CoverageRequestCardProps) {
  const empty = filled === 0 && capacity > 0;

  return (
    <Card className={`min-w-0 gap-3! p-5! font-sans ${empty ? "border-0! border-l-[3px]! border-brand-red! bg-status-red-light!" : "border-gray-lines!"}`}>
      <p className="w-full text-base wrap-anywhere text-shift-text">{shiftLabel}</p>
      {reason && (
        <blockquote className="w-full rounded-lg border border-[#2557cd]/20 bg-[#2557cd]/[0.08] p-2 text-xs wrap-anywhere text-shift-text">
          <span aria-hidden="true" className="font-semibold text-[#2557cd]/50">“ </span>
          {reason}
          <span aria-hidden="true" className="font-semibold text-[#2557cd]/50"> ”</span>
        </blockquote>
      )}
      <div className="mt-auto flex w-full flex-wrap items-end gap-x-5 gap-y-2">
        <StaffingCount filled={filled} capacity={capacity} showIcons />
        {action && <div className="min-w-0 flex-1">{action}</div>}
      </div>
    </Card>
  );
}
