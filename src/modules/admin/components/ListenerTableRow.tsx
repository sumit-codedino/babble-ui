import { type Listener } from "@/modules/admin/data";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { StatusBadge } from "./StatusBadge";

interface ListenerTableRowProps {
    listener: Listener;
    isLast: boolean;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export function ListenerTableRow({
    listener,
    isLast,
    onEdit,
    onDelete,
}: ListenerTableRowProps) {
    return (
        <div
            className={`grid grid-cols-7 gap-4 p-6 border-x border-b border-[#DBDADE] ${
                isLast ? "rounded-b-3xl" : ""
            }`}
        >
            <div className="text-base text-[#72346A] font-sf-pro">
                {listener.id}
            </div>
            <div className="text-base text-[#282C34] font-sf-pro">
                {listener.name}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {listener.email}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {listener.sessionsCount}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {listener.lastActive}
            </div>
            <div>
                <StatusBadge
                    status={
                        listener.status === "active" ? "active" : "completed"
                    }
                />
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onEdit?.(listener.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Edit listener"
                >
                    <EditIcon />
                </button>
                <button
                    onClick={() => onDelete?.(listener.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Delete listener"
                >
                    <TrashIcon />
                </button>
            </div>
        </div>
    );
}


