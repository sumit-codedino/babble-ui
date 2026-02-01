import { type Listener } from "@/modules/admin/data";
import { ListenerTableRow } from "./ListenerTableRow";

interface ListenersTableProps {
    listeners: Listener[];
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

const TABLE_HEADERS = [
    "Listener ID",
    "Name",
    "Email",
    "Sessions",
    "Last Active",
    "Status",
    "Actions",
];

export function ListenersTable({
    listeners,
    onEdit,
    onDelete,
}: ListenersTableProps) {
    return (
        <div className="overflow-x-auto -mx-6 lg:-mx-10 px-6 lg:px-10">
            <div className="min-w-[700px]">
                {/* Table Header */}
                <div className="grid grid-cols-7 gap-4 p-6 bg-[#E7E7E7] border border-[#DBDADE] rounded-t-3xl">
                    {TABLE_HEADERS.map((header) => (
                        <div
                            key={header}
                            className="text-sm text-[#444] font-sf-pro"
                        >
                            {header}
                        </div>
                    ))}
                </div>

                {/* Table Rows */}
                {listeners.map((listener, index) => (
                    <ListenerTableRow
                        key={listener.id}
                        listener={listener}
                        isLast={index === listeners.length - 1}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                ))}
            </div>
        </div>
    );
}


