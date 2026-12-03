"use client";

import Image from "next/image";
import StaffingCount from "./StaffingCount";

export interface ShiftAssignee {
  id: string;
  name: string;
  avatarUrl?: string;
}

export interface ShiftCardProps {
  committee: string;
  time: string; // e.g. "9 a.m. – 11 a.m."
  filled: number; // assignments.length
  capacity: number;
  variant?: "normal" | "low-staffed" | "open-hours";
  assignees?: ShiftAssignee[]; // avatar-chip mode (manager)
  maxAvatars?: number; // overflow → "+N"
  action?: React.ReactNode; // e.g. Join / Drop / Cover button (employee)
  onClick?: () => void;
}

export default function ShiftCard({
  committee, time, filled, capacity, variant, assignees, maxAvatars = 3, action, onClick,
}: ShiftCardProps) {
  const managerView = assignees !== undefined;
  const lowStaffed = variant ? variant === "low-staffed" : filled < capacity;
  const visibleAssignees = assignees?.slice(0, Math.max(0, maxAvatars)) ?? [];
  const overflow = (assignees?.length ?? 0) - visibleAssignees.length;

  let surface = "bg-shift-current";
  if (lowStaffed) {
    surface = managerView
      ? "border border-shift-no-coverage bg-white text-shift-no-coverage"
      : "border-l-[3px] border-brand-red bg-status-red-light";
  } else if (variant === "open-hours") {
    surface = "bg-[#fff9d5]";
  }

  return (
    <div className={`relative flex w-full min-w-0 flex-col justify-between gap-2 rounded-lg font-sans ${surface} ${managerView ? "min-h-[70px] p-3" : "min-h-[99px] p-2 text-shift-text"}`}>
      {onClick && (
        <button type="button" onClick={onClick}
          aria-label={`View ${committee}, ${time}, ${filled} of ${capacity} assigned`}
          className="absolute inset-0 z-10 cursor-pointer rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue" />
      )}
      <div className={managerView ? "flex flex-1 flex-wrap items-center justify-between gap-x-2 gap-y-1" : undefined}>
        <div className="min-w-0 wrap-anywhere">
          <p className={managerView ? "text-base leading-5 font-semibold" : "text-sm"}>{committee}</p>
          <p className={managerView ? "text-sm" : "text-xs text-text-soft"}>{time}</p>
        </div>
        {managerView && (
          <div className="flex flex-wrap items-center justify-end gap-1">
            {lowStaffed && <Image src="/icons/shift-warning.svg" alt="Low staffed" width={24} height={24} />}
            {visibleAssignees.length > 0 && (
              <ul aria-label="Assignees" className="flex flex-wrap -space-x-3">
                {visibleAssignees.map(({ id, name, avatarUrl }) => (
                  <li key={id} title={name}
                    className="relative grid size-[30px] place-items-center overflow-hidden rounded-full border border-white bg-[#ff8686] text-sm font-semibold text-black">
                    <span className="sr-only">{name}</span>
                    <span aria-hidden="true">{Array.from(name.trim())[0]?.toUpperCase()}</span>
                    {avatarUrl && (
                      <Image key={avatarUrl} src={avatarUrl} alt="" width={30} height={30} unoptimized
                        className="absolute inset-0 size-full object-cover"
                        onError={event => { event.currentTarget.hidden = true; }} />
                    )}
                  </li>
                ))}
              </ul>
            )}
            {overflow > 0 && (
              <span className="rounded-full bg-white px-1.5 py-1 text-xs font-semibold text-shift-text">
                +{overflow}<span className="sr-only"> more assignees</span>
              </span>
            )}
            <StaffingCount filled={filled} capacity={capacity} />
          </div>
        )}
      </div>
      {!managerView && (
        <div className="flex items-center justify-between gap-2">
          <StaffingCount filled={filled} capacity={capacity} showIcons />
          {lowStaffed && <Image src="/icons/shift-alert.svg" alt="Low staffed" width={16} height={15} />}
        </div>
      )}
      {action && <div className="relative z-20 self-start">{action}</div>}
    </div>
  );
}
