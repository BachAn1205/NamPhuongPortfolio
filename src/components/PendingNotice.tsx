import { Clock3 } from "lucide-react";

interface PendingNoticeProps {
  label?: string;
  note?: string;
  className?: string;
  compact?: boolean;
}

export default function PendingNotice({
  label = "Đang chờ bổ sung thông tin",
  note,
  className = "",
  compact = false,
}: PendingNoticeProps) {
  if (compact) {
    return (
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#f7d6d0]/30 border border-[#d87d7d]/35 text-[#d87d7d] text-xs font-mono tracking-wide ${className}`}
      >
        <Clock3 className="w-3.5 h-3.5 animate-pulse" />
        <span className="font-medium">{label}</span>
      </div>
    );
  }

  return (
    <div
      className={`p-6 sm:p-8 rounded-2xl bg-[#f7d6d0]/20 border border-dashed border-[#d87d7d]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all ${className}`}
    >
      <div className="flex items-start sm:items-center gap-3.5">
        <div className="w-9 h-9 rounded-xl bg-white border border-[#d87d7d]/25 flex items-center justify-center text-[#d87d7d] shrink-0 shadow-sm">
          <Clock3 className="w-4 h-4 animate-pulse" />
        </div>
        <div>
          <div className="text-sm font-semibold text-[#1c1917] tracking-tight">
            {label}
          </div>
          {note && (
            <p className="text-xs text-[#78716c] font-light mt-0.5">
              {note}
            </p>
          )}
        </div>
      </div>
      <span className="text-[11px] font-mono uppercase tracking-wider text-[#d87d7d] bg-white px-3 py-1 rounded-full border border-[#d87d7d]/20 shadow-xs shrink-0">
        In Progress
      </span>
    </div>
  );
}
