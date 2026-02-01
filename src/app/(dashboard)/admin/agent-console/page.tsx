"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { AddIcon, ArrowLeftIcon } from "@/components/icons";
import {
  PageHeader,
  Pagination,
} from "@/modules/admin/components";
import { useRouter } from "next/navigation";
import EditIcon from "@/components/icons/EditIcon";
import TrashIcon from "@/components/icons/TrashIcon";
import { useAuth } from "@/contexts/AuthContext";
import toast from "react-hot-toast";

const VOICE_OPTIONS = [
  { id: "a167e0f3-df7e-4d52-a9c3-f949145efdab", name: "Blake", language: "English" },
  { id: "5c5ad5e7-1020-476b-8b91-fdcbe9cc313c", name: "Daniela", language: "Spanish" },
  { id: "9626c31c-bec5-4cca-baa8-f8ba9e84c8bc", name: "Jacqueline", language: "English" },
  { id: "f31cc6a7-c1e8-4764-980c-60a361443dd1", name: "Robyn", language: "English" },
  { id: "a01c369f-6d2d-4185-bc20-b32c225eab70", name: "Fiona - Witty Woman", language: "English" },
  { id: "638efaaa-4d0c-442e-b701-3fae16aad012", name: "Sameer - Problem Solver", language: "English" },
  { id: "6ccbfb76-1fc6-48f7-b71d-91ac6298247b", name: "Tessa", language: "English" },
  { id: "228fca29-3a0a-435c-8728-5cb483251068", name: "Kiefer", language: "English" },
  { id: "5cad89c9-d88a-4832-89fb-55f2f16d13d3", name: "Brandon", language: "English" },
  { id: "ec1e269e-9ca0-402f-8a18-58e0e022355a", name: "Ariana", language: "English" },
  { id: "cefcb124-080b-4655-b31f-932f3ee743de", name: "Elena - Narrator", language: "Spanish" },
  { id: "846fa30b-6e1a-49b9-b7df-6be47092a09a", name: "Pablo - Clear Storyteller", language: "Spanish" },
  { id: "30212483-5c20-479c-8121-f93cd24e30a6", name: "Camila", language: "Spanish" },
  { id: "7b001dff-b8b2-4da7-92e4-5c794798effa", name: "Jorge", language: "Spanish" },
  { id: "7a5d4663-88ae-47b7-808e-8f9b9ee4127b", name: "Hua - Sunny Support", language: "Chinese" },
  { id: "eda5bbff-1ff1-4886-8ef1-4e69a77640a0", name: "Kai - Commercial Man", language: "Chinese" },
  { id: "e90c6678-f0d3-4767-9883-5d0ecf5894a8", name: "Yue - Gentle Woman", language: "Chinese" },
  { id: "16212f18-4955-4be9-a6cd-2196ce2c11d1", name: "Hao - Friendly Guy", language: "Chinese" },
];

const TABLE_HEADERS = ["Agent ID", "Agent Name", "Agent Voice", "Actions"];

interface Agent {
  agent_id: string;
  agent_name: string;
  agent_description: string;
  agent_prompt: string;
  agent_welcome_message: string;
  agent_voice_id: string;
  agent_welcome_message_enabled: boolean;
}

interface AgentTableRowProps {
  agent: { id: string; name: string; voice: string };
  isLast: boolean;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

// Helper function to get voice name from voice ID
const getVoiceName = (voiceId: string): string => {
  const voice = VOICE_OPTIONS.find((v) => v.id === voiceId);
  return voice ? `${voice.name} (${voice.language})` : voiceId;
};

function AgentTableRow({
  agent,
  isLast,
  onEdit,
  onDelete,
}: AgentTableRowProps) {
  return (
    <div
      className={`grid grid-cols-4 gap-4 p-6 border-x border-b border-border bg-card-bg ${
        isLast ? "rounded-b-3xl" : ""
      }`}
    >
      <div className="text-base text-foreground font-sf-pro font-bold">{agent.id.split("-")[0]}</div>
      <div className="text-base text-foreground font-sf-pro font-semibold">{agent.name}</div>
      <div className="text-base text-foreground font-sf-pro font-semibold">{agent.voice}</div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit?.(agent.id)}
          className="p-2 hover:bg-surface rounded-lg transition-colors text-foreground"
          aria-label="Edit agent"
        >
          <EditIcon className="text-foreground" stroke="currentColor" />
        </button>
        <button
          onClick={() => onDelete?.(agent.id)}
          className="p-2 hover:bg-surface rounded-lg transition-colors text-foreground"
          aria-label="Delete agent"
        >
          <TrashIcon className="text-foreground" stroke="currentColor" />
        </button>
      </div>
    </div>
  );
}

export default function AgentConsolePage() {
  const router = useRouter();
  const { userId } = useAuth();
  const [currentPage, setCurrentPage] = useState(1);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const totalPages = 1;

  const fetchAgents = useCallback(async () => {
    if (!userId) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await fetch("/api/list-agents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to fetch agents");
      }

      const data = await response.json();
      // Assuming the API returns an array of agents or an object with agents array
      const agentsList = Array.isArray(data) ? data : data.agents || [];
      setAgents(agentsList);
    } catch (err) {
      console.error("Error fetching agents:", err);
      setError(err instanceof Error ? err.message : "Failed to fetch agents");
      toast.error(
        err instanceof Error ? err.message : "Failed to fetch agents"
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchAgents();
  }, [fetchAgents]);

  const handleEdit = (id: string) => {
    router.push(`/admin/edit-agent?id=${id}`);
  };

  const handleDelete = (id: string) => {
    // TODO: Implement delete functionality
    console.log("Delete agent:", id);
  };

  // Transform API agents to table format
  const tableAgents = agents.map((agent) => ({
    id: agent.agent_id,
    name: agent.agent_name,
    voice: getVoiceName(agent.agent_voice_id),
  }));

  return (
    <>
      {/* Back Button - Desktop */}
      <div className="mb-4 hidden sm:block">
        <Button
          variant="secondary"
          icon={<ArrowLeftIcon />}
          onClick={() => router.push("/admin")}
          className="w-auto"
        >
          Back
        </Button>
      </div>

      {/* Back Button - Mobile */}
      <div className="mb-4 sm:hidden">
        <Button
          variant="secondary"
          icon={<ArrowLeftIcon />}
          onClick={() => router.push("/admin")}
          className="w-full"
        >
          Back
        </Button>
      </div>

      <PageHeader
        title="Agent Console"
        titleColor="text-foreground"
        actions={
          <Button
            variant="primary"
            icon={<AddIcon />}
            className="w-full sm:w-auto"
            onClick={() => router.push("/admin/create-agent")}
          >
            Create Agent
          </Button>
        }
      />

      <div className="bg-card-bg border-2 border-foreground rounded-[36px] p-6 lg:p-10 shadow-modern-xl mt-4">
        <div className="overflow-x-auto -mx-6 lg:-mx-10 px-6 lg:px-10">
          <div className="min-w-[600px]">
            {/* Table Header */}
            <div className="grid grid-cols-4 gap-4 p-6 bg-surface border-2 border-foreground rounded-t-3xl">
              {TABLE_HEADERS.map((header) => (
                <div
                  key={header}
                  className="text-sm text-foreground font-sf-pro font-bold"
                >
                  {header}
                </div>
              ))}
            </div>

            {/* Table Rows */}
            {loading ? (
              <div className="p-6 border-x border-b border-border bg-card-bg rounded-b-3xl text-center text-foreground font-sf-pro font-semibold">
                Loading agents...
              </div>
            ) : error ? (
              <div className="p-6 border-x border-b border-border bg-card-bg rounded-b-3xl text-center text-red-400 font-sf-pro font-semibold">
                {error}
              </div>
            ) : tableAgents.length === 0 ? (
              <div className="p-6 border-x border-b border-border bg-card-bg rounded-b-3xl text-center text-foreground font-sf-pro font-semibold">
                No agents found
              </div>
            ) : (
              tableAgents.map((agent, index) => (
                <AgentTableRow
                  key={agent.id}
                  agent={agent}
                  isLast={index === tableAgents.length - 1}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              ))
            )}
          </div>
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </>
  );
}
