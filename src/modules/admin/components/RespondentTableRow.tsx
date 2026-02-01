import { type Respondent } from "@/modules/admin/data";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { StatusBadge } from "./StatusBadge";

interface RespondentTableRowProps {
    respondent: Respondent;
    isLast: boolean;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export function RespondentTableRow({
    respondent,
    isLast,
    onEdit,
    onDelete,
}: RespondentTableRowProps) {
    return (
        <div
            className={`grid grid-cols-7 gap-4 p-6 border-x border-b border-[#DBDADE] ${
                isLast ? "rounded-b-3xl" : ""
            }`}
        >
            <div className="text-base text-[#72346A] font-sf-pro">
                {respondent.id}
            </div>
            <div className="text-base text-[#282C34] font-sf-pro">
                {respondent.name}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {respondent.email}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {respondent.sessionsCount}
            </div>
            <div className="text-base text-[#8D8D8D] font-sf-pro">
                {respondent.lastActive}
            </div>
            <div>
                <StatusBadge
                    status={
                        respondent.status === "active" ? "active" : "completed"
                    }
                />
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onEdit?.(respondent.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Edit respondent"
                >
                    <EditIcon />
                </button>
                <button
                    onClick={() => onDelete?.(respondent.id)}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    aria-label="Delete respondent"
                >
                    <TrashIcon />
                </button>
            </div>
        </div>
    );
}


