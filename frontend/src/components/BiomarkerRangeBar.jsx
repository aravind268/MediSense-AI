export const BiomarkerRangeBar = ({
  value,
  min,
  max,
  status
}) => {
  const span = Math.max(max - min, 1);
  const trackMin = Math.max(0, min - span * 0.25);
  const trackMax = max + span * 0.25;
  const trackSpan = Math.max(trackMax - trackMin, 1);
  const clampPct = (val) => Math.min(98, Math.max(2, (val - trackMin) / trackSpan * 100));
  const normalLeftPct = clampPct(min);
  const normalRightPct = clampPct(max);
  const markerPct = clampPct(value);
  const markerColor = status === "normal" ? "bg-teal-600 ring-teal-200" : status === "borderline" ? "bg-amber-500 ring-amber-200" : "bg-rose-600 ring-rose-200";
  return <div className="mt-2.5">
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
        {
    /* Normal Reference Band */
  }
        <div
    className="absolute top-0 bottom-0 rounded-full bg-teal-500/25"
    style={{
      left: `${normalLeftPct}%`,
      width: `${Math.max(4, normalRightPct - normalLeftPct)}%`
    }}
  />
        {
    /* Measured Value Indicator */
  }
        <div
    className={`absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-4 ${markerColor}`}
    style={{ left: `${markerPct}%` }}
  />
      </div>
    </div>;
};
