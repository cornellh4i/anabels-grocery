interface StaffingCountProps {
  filled: number;
  capacity: number;
  showIcons?: boolean;
}

export default function StaffingCount({ filled, capacity, showIcons }: StaffingCountProps) {
  return (
    <span className="inline-flex items-center gap-2 whitespace-nowrap text-[10px]">
      {showIcons && capacity === 3 && (
        // Use the SVG's intrinsic fractional height.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/icons/staffing-${Math.min(filled, 3)}.svg`} alt="" />
      )}
      <span>{filled}/{capacity}<span className="sr-only"> assigned</span></span>
    </span>
  );
}
