"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { PageHeader } from "@/modules/admin/components";
import { Button } from "@/components/ui/Button";
import { ArrowLeftIcon } from "@/components/icons";
import { useRouter } from "next/navigation";
import { Modal } from "@/components/ui/Modal";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/AuthContext";

// Voice options with ID and display name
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

interface Agent {
  agent_id: string;
  agent_name: string;
  agent_description: string;
  agent_prompt: string;
  agent_welcome_message: string;
  agent_voice_id: string;
  agent_welcome_message_enabled: boolean;
  created_at?: string;
  updated_at?: string;
  created_by?: string;
}

interface GetAgentResponse {
  message: string;
  agent_id: string;
  agent: Agent;
}

function EditAgentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const agentId = searchParams.get("id");

  const [agentName, setAgentName] = useState("");
  const [agentDescription, setAgentDescription] = useState("");
  const [agentVoice, setAgentVoice] = useState("");
  const [instructions, setInstructions] = useState("");
  const [welcomeMessageEnabled, setWelcomeMessageEnabled] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [fetchingAgent, setFetchingAgent] = useState(true);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [errors, setErrors] = useState<{
    agentName?: string;
    agentVoice?: string;
    instructions?: string;
    welcomeMessage?: string;
  }>({});
  const { userId } = useAuth();

  // Fetch agent data on mount
  useEffect(() => {
    const fetchAgent = async () => {
      if (!agentId) {
        setFetchingAgent(false);
        return;
      }

      setFetchingAgent(true);
      try {
        const response = await fetch("/api/get-agent", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            agent_id: agentId,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || "Failed to fetch agent");
        }

        const data: GetAgentResponse = await response.json();
        const agent = data.agent;

        if (agent) {
          setAgentName(agent.agent_name || "");
          setAgentDescription(agent.agent_description || "");
          setAgentVoice(agent.agent_voice_id || "");
          setInstructions(agent.agent_prompt || "");
          setWelcomeMessageEnabled(agent.agent_welcome_message_enabled || false);
          setWelcomeMessage(agent.agent_welcome_message || "");
        } else {
          toast.error("Agent not found");
          router.push("/admin/agent-console");
        }
      } catch (error) {
        console.error("Error fetching agent:", error);
        toast.error(
          error instanceof Error ? error.message : "Failed to load agent data"
        );
        router.push("/admin/agent-console");
      } finally {
        setFetchingAgent(false);
      }
    };

    fetchAgent();
  }, [agentId, router]);

  const validateForm = () => {
    const newErrors: typeof errors = {};

    if (!agentName.trim()) {
      newErrors.agentName = "Agent name is required";
    }

    if (!agentVoice) {
      newErrors.agentVoice = "Agent voice is required";
    }

    if (!instructions.trim()) {
      newErrors.instructions = "Instructions are required";
    }

    if (welcomeMessageEnabled && !welcomeMessage.trim()) {
      newErrors.welcomeMessage = "Welcome message is required when enabled";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!agentId) {
      toast.error("Agent ID is missing");
      return;
    }

    // Clear previous errors
    setErrors({});

    // Validate form
    if (!validateForm()) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("/api/update-agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user_id: userId,
          agent_id: agentId,
          agent_name: agentName.trim(),
          agent_description: agentDescription.trim() || "",
          agent_voice_id: agentVoice,
          agent_prompt: instructions.trim(),
          agent_welcome_message: welcomeMessageEnabled
            ? welcomeMessage.trim()
            : "",
          agent_welcome_message_enabled: welcomeMessageEnabled,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to update agent");
      }

      // Show success modal
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Error updating agent:", error);
      toast.error(
        error instanceof Error ? error.message : "Failed to update agent"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSuccessModalClose = () => {
    setShowSuccessModal(false);
    router.push("/admin/agent-console");
  };

  return (
    <>
      <PageHeader
        title="Edit Agent"
        titleColor="text-foreground"
        actions={
          <Button
            variant="secondary"
            icon={<ArrowLeftIcon />}
            onClick={() => router.push("/admin/agent-console")}
            className="hidden sm:flex"
          >
            Back
          </Button>
        }
      />

      {/* Mobile Back Button */}
      <div className="sm:hidden mb-6">
        <Button
          variant="secondary"
          icon={<ArrowLeftIcon />}
          onClick={() => router.push("/admin/agent-console")}
          className="w-full"
        >
          Back
        </Button>
      </div>

      <div className="bg-card-bg border-2 border-foreground rounded-[36px] p-6 lg:p-10 space-y-8 shadow-modern-xl mt-4">
        {/* Name Section */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bricolage font-bold text-foreground mb-2">
              Name
            </h3>
            <p className="text-sm font-sf-pro text-foreground font-semibold">
              Reference name for dispatch rules and frontends. Changing it
              disconnects assigned rules.{" "}
            </p>
          </div>
          <div>
            <input
              type="text"
              value={agentName}
              onChange={(e) => {
                setAgentName(e.target.value);
                if (errors.agentName) {
                  setErrors({ ...errors, agentName: undefined });
                }
              }}
              disabled={fetchingAgent}
              className={`w-full px-4 py-3 border-2 rounded-2xl bg-card-bg font-sf-pro text-sm text-foreground placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-foreground/20 transition-all shadow-modern-sm ${
                errors.agentName
                  ? "border-red-400 focus:border-red-400"
                  : "border-border focus:border-foreground"
              } ${fetchingAgent ? "opacity-50 cursor-not-allowed" : ""} font-semibold`}
              placeholder="Enter agent name"
            />
            {errors.agentName && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.agentName}
              </p>
            )}
          </div>
        </div>

        {/* Description Section */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bricolage font-bold text-foreground mb-2">
              Description
            </h3>
            <p className="text-sm font-sf-pro text-foreground font-semibold">
              Optional description for your agent.
            </p>
          </div>
          <input
            type="text"
            value={agentDescription}
            onChange={(e) => setAgentDescription(e.target.value)}
            disabled={fetchingAgent}
            className={`w-full px-4 py-3 border-2 border-border rounded-2xl bg-card-bg font-sf-pro text-sm text-foreground placeholder:text-text-secondary outline-none focus:border-foreground focus:ring-2 focus:ring-foreground/20 transition-all shadow-modern-sm ${
              fetchingAgent ? "opacity-50 cursor-not-allowed" : ""
            } font-semibold`}
            placeholder="Enter agent description (optional)"
          />
        </div>

        {/* Voice Section */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bricolage font-bold text-foreground mb-2">
              Agent Voice
            </h3>
            <p className="text-sm font-sf-pro text-foreground font-semibold">
              Select the voice for your agent.
            </p>
          </div>
          <div>
            <div className="relative">
              <select
                value={agentVoice}
                onChange={(e) => {
                  setAgentVoice(e.target.value);
                  if (errors.agentVoice) {
                    setErrors({ ...errors, agentVoice: undefined });
                  }
                }}
                disabled={fetchingAgent}
                className={`w-full px-4 py-3 pr-10 border-2 rounded-2xl bg-card-bg font-sf-pro text-sm text-foreground outline-none focus:ring-2 focus:ring-foreground/20 transition-all appearance-none cursor-pointer shadow-modern-sm ${
                  errors.agentVoice
                    ? "border-red-400 focus:border-red-400"
                    : "border-border focus:border-foreground"
                } ${fetchingAgent ? "opacity-50 cursor-not-allowed" : ""} font-semibold`}
              >
                <option value="" disabled>
                  Select a voice
                </option>
                {VOICE_OPTIONS.map((voice) => (
                  <option key={voice.id} value={voice.id}>
                    {voice.name} ({voice.language})
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M5 7.5L10 12.5L15 7.5"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-foreground"
                  />
                </svg>
              </div>
            </div>
            {errors.agentVoice && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.agentVoice}
              </p>
            )}
          </div>
        </div>

        {/* Instructions Section */}
        <div className="space-y-3">
          <div>
            <h3 className="text-xl font-bricolage font-bold text-foreground mb-2">
              Instructions
            </h3>
            <p className="text-sm font-sf-pro text-foreground font-semibold">
              Define your agent's personality, tone, and behavior guidelines.{" "}
            </p>
          </div>
          <div>
            <textarea
              value={instructions}
              onChange={(e) => {
                setInstructions(e.target.value);
                if (errors.instructions) {
                  setErrors({ ...errors, instructions: undefined });
                }
              }}
              disabled={fetchingAgent}
              rows={12}
              className={`w-full px-4 py-3 border-2 rounded-2xl bg-card-bg font-sf-pro text-sm text-foreground placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-foreground/20 transition-all resize-none shadow-modern-sm ${
                errors.instructions
                  ? "border-red-400 focus:border-red-400"
                  : "border-border focus:border-foreground"
              } ${fetchingAgent ? "opacity-50 cursor-not-allowed" : ""} font-semibold`}
              placeholder="Enter agent instructions..."
            />
            {errors.instructions && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.instructions}
              </p>
            )}
          </div>
        </div>

        {/* Welcome Message Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bricolage font-bold text-foreground mb-2">
                Welcome message
              </h3>
              <p className="text-sm font-sf-pro text-foreground font-semibold">
                The first message your agent says when a call begins.{" "}
              </p>
            </div>
            <label className="flex items-center gap-2 cursor-pointer">
              <span className="text-sm font-sf-pro font-bold text-foreground">
                {welcomeMessageEnabled ? "ON" : "OFF"}
              </span>
              <div
                className={`relative w-12 h-6 rounded-full transition-colors duration-200 ${
                  welcomeMessageEnabled
                    ? "bg-foreground"
                    : "bg-border"
                } ${fetchingAgent ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => {
                  if (!fetchingAgent) {
                    setWelcomeMessageEnabled(!welcomeMessageEnabled);
                  }
                }}
              >
                <div
                  className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transition-transform duration-200 ${
                    welcomeMessageEnabled ? "translate-x-6" : "translate-x-0"
                  }`}
                />
              </div>
            </label>
          </div>

          {welcomeMessageEnabled ? (
            <div>
              <textarea
                value={welcomeMessage}
                onChange={(e) => {
                  setWelcomeMessage(e.target.value);
                  if (errors.welcomeMessage) {
                    setErrors({ ...errors, welcomeMessage: undefined });
                  }
                }}
                disabled={fetchingAgent}
                rows={4}
                className={`w-full px-4 py-3 border-2 rounded-2xl bg-card-bg font-sf-pro text-sm text-foreground placeholder:text-text-secondary outline-none focus:ring-2 focus:ring-foreground/20 transition-all resize-none shadow-modern-sm ${
                  errors.welcomeMessage
                    ? "border-red-400 focus:border-red-400"
                    : "border-border focus:border-foreground"
                } ${fetchingAgent ? "opacity-50 cursor-not-allowed" : ""} font-semibold`}
                placeholder="Enter welcome message..."
              />
              {errors.welcomeMessage && (
                <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                  {errors.welcomeMessage}
                </p>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-6 border-2 border-dashed border-border rounded-2xl bg-surface">
              <div className="w-16 h-16 rounded-lg bg-surface-hover flex items-center justify-center mb-4">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-foreground"
                >
                  <path
                    d="M8 10H16M8 14H16M6 20H18C19.1046 20 20 19.1046 20 18V6C20 4.89543 19.1046 4 18 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M8 6H16V10H8V6Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <p className="text-base font-sf-pro font-bold text-foreground mb-2">
                Welcome message is off
              </p>
              <p className="text-sm font-sf-pro text-foreground text-center font-semibold">
                Your agent will wait for the user to start speaking
              </p>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end pt-4">
          <Button
            variant="primary"
            onClick={handleSubmit}
            disabled={loading || fetchingAgent}
            loading={loading}
          >
            Update Agent
          </Button>
        </div>
      </div>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={handleSuccessModalClose}
        className="w-full max-w-[428px] mx-4"
      >
        <div className="bg-card-bg rounded-[24px] border-2 border-foreground shadow-modern-xl overflow-hidden">
          {/* Header */}
          <div className="flex justify-center items-center px-4 pt-6 pb-0">
            <h2 className="text-foreground text-center font-['SF_Pro_Rounded'] text-[20px] font-bold leading-[24px]">
              Success
            </h2>
          </div>

          {/* Content */}
          <div className="flex flex-col justify-center items-center gap-8 px-8 py-8">
            {/* Success Icon */}
            <div className="w-16 h-16 rounded-full bg-surface border-2 border-foreground flex items-center justify-center">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M20 6L9 17L4 12"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-foreground"
                />
              </svg>
            </div>

            {/* Success Message */}
            <p className="text-foreground text-center font-['SF_Pro_Rounded'] text-[16px] font-semibold leading-[24px]">
              Successfully updated an agent
            </p>

            {/* OK Button */}
            <button
              onClick={handleSuccessModalClose}
              className="w-full flex justify-center items-center px-6 py-[18px] rounded-[36px] bg-foreground text-background font-['SF_Pro_Rounded'] text-[16px] font-bold leading-[20px] transition-all hover:bg-primary-hover cursor-pointer shadow-modern-md"
            >
              OK
            </button>
          </div>
        </div>
      </Modal>

      {/* Loading Overlay for fetching agent data */}
      {fetchingAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card-bg border-2 border-foreground rounded-2xl p-6 shadow-modern-xl flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground"></div>
            <p className="text-foreground font-sf-pro text-sm font-semibold">
              Loading agent data...
            </p>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card-bg border-2 border-foreground rounded-2xl p-6 shadow-modern-xl flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground"></div>
            <p className="text-foreground font-sf-pro text-sm font-semibold">
              Updating agent...
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default function EditAgentPage() {
  return (
    <Suspense
      fallback={
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-card-bg border-2 border-foreground rounded-2xl p-6 shadow-modern-xl flex flex-col items-center gap-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-foreground"></div>
            <p className="text-foreground font-sf-pro text-sm font-semibold">Loading...</p>
          </div>
        </div>
      }
    >
      <EditAgentPageContent />
    </Suspense>
  );
}
