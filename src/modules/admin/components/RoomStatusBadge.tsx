import { type Room } from "@/modules/admin/types";

interface RoomStatusBadgeProps {
  status: Room["room_status"];
  variant?: "light" | "solid";
}

const LIGHT_STYLES: Record<
  Room["room_status"],
  { bg: string; text: string; label: string }
> = {
  completed: {
    bg: "bg-green-100",
    text: "text-green-800",
    label: "Completed",
  },
  active: {
    bg: "bg-blue-100",
    text: "text-blue-800",
    label: "Active",
  },
  created: {
    bg: "bg-yellow-100",
    text: "text-yellow-800",
    label: "Created",
  },
};

const SOLID_STYLES: Record<
  Room["room_status"],
  { bg: string; text: string; label: string }
> = {
  completed: {
    bg: "bg-[#34C759]",
    text: "text-white",
    label: "Completed",
  },
  active: {
    bg: "bg-[#38b566]",
    text: "text-white",
    label: "Active",
  },
  created: {
    bg: "bg-[#FFA500]",
    text: "text-white",
    label: "Created",
  },
};

export function RoomStatusBadge({
  status,
  variant = "solid",
}: RoomStatusBadgeProps) {
  const styles = variant === "solid" ? SOLID_STYLES : LIGHT_STYLES;
  const style = styles[status] || {
    bg: "bg-gray-100",
    text: "text-gray-800",
    label: "Unknown",
  };

  return (
    <span
      className={`inline-flex px-3 py-1 ${
        variant === "solid" ? "rounded-full px-4" : "rounded-xl"
      } text-xs font-sf-pro ${
        variant === "light" ? "font-medium" : "font-semibold"
      } ${style.bg} ${style.text}`}
    >
      {style.label}
    </span>
  );
}
