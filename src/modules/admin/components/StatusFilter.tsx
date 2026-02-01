interface StatusFilterProps {
  currentStatus: "active" | "completed" | "created";
  onStatusChange: (status: "active" | "completed" | "created") => void;
}

const STATUS_OPTIONS: Array<{
  value: "active" | "completed" | "created";
  label: string;
}> = [
  { value: "active", label: "Active" },
  { value: "created", label: "Created" },
  { value: "completed", label: "Completed" },
];

export function StatusFilter({
  currentStatus,
  onStatusChange,
}: StatusFilterProps) {
  return (
    <div className="flex items-center gap-1 sm:gap-2 bg-[#F8F9FA] rounded-xl p-1 border border-[#E3E3E3] w-full sm:w-auto overflow-x-auto">
      {STATUS_OPTIONS.map((option) => (
        <button
          key={option.value}
          onClick={() => onStatusChange(option.value)}
          className={`px-3 sm:px-4 py-2 rounded-lg font-sf-pro text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
            currentStatus === option.value
              ? "bg-[#38b566] text-white shadow-sm"
              : "text-[#444] hover:bg-white"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
