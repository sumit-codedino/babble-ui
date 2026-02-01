"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { AddIcon, ExportIcon } from "@/components/icons";
import { mockListeners } from "@/modules/admin/data";
import {
    PageHeader,
    TableFilters,
    ListenersTable,
    Pagination,
} from "@/modules/admin/components";

export default function AdminListenersPage() {
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 3;

    const handleEdit = (id: string) => {
        // TODO: Implement edit functionality
        console.log("Edit listener:", id);
    };

    const handleDelete = (id: string) => {
        // TODO: Implement delete functionality
        console.log("Delete listener:", id);
    };

    const handleExport = () => {
        // TODO: Implement export functionality
        console.log("Export listeners");
    };

    return (
        <>
            <PageHeader
                title="Listeners"
                subtitle={`Showing ${mockListeners.length} listeners`}
                titleColor="text-[#38b566]"
                actions={
                    <>
                        <Button variant="social" className="w-full sm:w-auto">
                            <ExportIcon />
                            Export
                        </Button>
                        <Button
                            variant="primary"
                            icon={<AddIcon />}
                            className="w-full sm:w-auto"
                        >
                            Add Listener
                        </Button>
                    </>
                }
            />

            <div className="bg-white/70 backdrop-blur-[15px] border border-[#776F69]/28 rounded-[36px] p-6 lg:p-10">
                <TableFilters
                    title="Listeners"
                    showFilters={false}
                    onExport={handleExport}
                />

                <ListenersTable
                    listeners={mockListeners}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />

                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={setCurrentPage}
                />
            </div>
        </>
    );
}


