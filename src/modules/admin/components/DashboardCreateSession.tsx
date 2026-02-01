"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { InputField, SelectField } from "@/components/forms/FormFields";
import { UserIcon } from "@/components/icons";
import toast from "react-hot-toast";
import { useAuth } from "@/contexts/AuthContext";

interface DashboardCreateSessionProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormData {
  participant_userId: string;
  agent_id: string;
  listener_userId: string;
  session_name: string;
}

interface FieldErrors {
  participant_userId?: string;
  agent_id?: string;
  listener_userId?: string;
  session_name?: string;
  general?: string;
}

interface Agent {
  agent_id: string;
  agent_name: string;
  agent_description: string;
  agent_prompt: string;
  agent_welcome_message: string;
  agent_voice_id: string;
  agent_welcome_message_enabled: boolean;
}

interface User {
  userId: string;
  userType: "participant" | "listener";
  password: string;
  created_at: string;
  updated_at: string;
}

export function DashboardCreateSession({
  isOpen,
  onClose,
  onSuccess,
}: DashboardCreateSessionProps) {
  const { userId } = useAuth();
  const [formData, setFormData] = useState<FormData>({
    participant_userId: "",
    agent_id: "",
    listener_userId: "",
    session_name: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showLinks, setShowLinks] = useState(false);
  const [participantLink, setParticipantLink] = useState<string>("");
  const [listenerLink, setListenerLink] = useState<string>("");
  const [participantUsers, setParticipantUsers] = useState<User[]>([]);
  const [listenerUsers, setListenerUsers] = useState<User[]>([]);
  const [agents, setAgents] = useState<Agent[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [loadingAgents, setLoadingAgents] = useState(false);

  const fetchUsers = async (userType: "participant" | "listener") => {
    try {
      const response = await fetch("/api/get-users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ userType }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to fetch users");
      }

      return data.users || [];
    } catch (error) {
      console.error(`Error fetching ${userType} users:`, error);
      toast.error(`Failed to load ${userType} users`);
      return [];
    }
  };

  const fetchAgents = async () => {
    if (!userId) return [];

    try {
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
        throw new Error("Failed to fetch agents");
      }

      const data = await response.json();
      const agentsList = Array.isArray(data) ? data : data.agents || [];
      return agentsList;
    } catch (error) {
      console.error("Error fetching agents:", error);
      toast.error("Failed to load agents");
      return [];
    }
  };

  useEffect(() => {
    if (isOpen) {
      const loadData = async () => {
        setLoadingUsers(true);
        setLoadingAgents(true);
        try {
          const [participants, listeners, agentsList] = await Promise.all([
            fetchUsers("participant"),
            fetchUsers("listener"),
            fetchAgents(),
          ]);
          setParticipantUsers(participants);
          setListenerUsers(listeners);
          setAgents(agentsList);
        } catch (error) {
          console.error("Error loading data:", error);
        } finally {
          setLoadingUsers(false);
          setLoadingAgents(false);
        }
      };
      loadData();
    }
  }, [isOpen, userId]);

  const validateForm = (): boolean => {
    const newErrors: FieldErrors = {};

    // Validate agent
    if (!formData.agent_id.trim()) {
      newErrors.agent_id = "Agent is required";
    }

    // Validate listener userId
    if (!formData.listener_userId.trim()) {
      newErrors.listener_userId = "Listener is required";
    }

    // Validate participant userId
    if (!formData.participant_userId.trim()) {
      newErrors.participant_userId = "Participant is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleParticipantUserIdChange = (value: string) => {
    setFormData({ ...formData, participant_userId: value });
    if (errors.participant_userId) {
      setErrors({ ...errors, participant_userId: undefined });
    }
  };

  const handleSessionNameChange = (value: string) => {
    setFormData({ ...formData, session_name: value });
    if (errors.session_name) {
      setErrors({ ...errors, session_name: undefined });
    }
  };

  const handleAgentIdChange = (value: string) => {
    setFormData({ ...formData, agent_id: value });
    if (errors.agent_id) {
      setErrors({ ...errors, agent_id: undefined });
    }
  };

  const handleListenerUserIdChange = (value: string) => {
    setFormData({ ...formData, listener_userId: value });
    if (errors.listener_userId) {
      setErrors({ ...errors, listener_userId: undefined });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setParticipantLink("");
    setListenerLink("");

    try {
      const response = await fetch("/api/create-room", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          participant_userId: formData.participant_userId.trim(),
          agent_id: formData.agent_id.trim(),
          listener_userId: formData.listener_userId.trim(),
          room_name: formData.session_name.trim(),
        }),
      });

      const data = await response.json();

      console.log("data", data);

      if (!response.ok) {
        throw new Error(data.error || "Failed to create room");
      }

      // Generate links for participant and listener
      // Try multiple possible response structures
      const roomSid = data.room?.sid;
      const participantSessionId = data.session?.participant_session_id;
      const listenerSessionId = data.session?.listener_session_id;

      console.log("roomSid", roomSid);
      console.log("participantSessionId", participantSessionId);
      console.log("listenerSessionId", listenerSessionId);

      if (roomSid) {
        const baseUrl = window.location.origin;
        const pLink = `${baseUrl}/room/${roomSid}/participant?sessionId=${participantSessionId}`;
        const lLink = `${baseUrl}/room/${roomSid}/listener?sessionId=${listenerSessionId}`;

        setParticipantLink(pLink);
        setListenerLink(lLink);
        setShowLinks(true);
        setIsSubmitting(false); // Stop loading state
      } else {
        // If room_sid is not found, show error
        throw new Error(
          "Room created but room_sid not found in response. Please contact support."
        );
      }
    } catch (error) {
      setErrors({
        general: error instanceof Error ? error.message : "An error occurred",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset showLinks when modal is closed externally
  useEffect(() => {
    if (!isOpen) {
      setShowLinks(false);
      setParticipantLink("");
      setListenerLink("");
      setFormData({
        participant_userId: "",
        agent_id: "",
        listener_userId: "",
        session_name: "",
      });
      setErrors({});
      setIsSubmitting(false);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (!isSubmitting) {
      // Reset all state
      setFormData({
        participant_userId: "",
        agent_id: "",
        listener_userId: "",
        session_name: "",
      });
      setErrors({});
      setShowLinks(false);
      setParticipantLink("");
      setListenerLink("");
      setIsSubmitting(false);
      onClose();
    }
  };

  const copyToClipboard = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${type} link copied to clipboard!`);
    } catch (err) {
      toast.error("Failed to copy link");
    }
  };

  const handleCloseLinks = () => {
    setShowLinks(false);
    setParticipantLink("");
    setListenerLink("");
    setFormData({
      participant_userId: "",
      agent_id: "",
      listener_userId: "",
      session_name: "",
    });
    setErrors({});
    onClose();
    onSuccess?.();
  };

  // Show links view if showLinks is true and we have at least one link
  if (showLinks && participantLink && listenerLink) {
    return (
      <Modal isOpen={isOpen} onClose={handleCloseLinks}>
        <div className="bg-card-bg border-2 border-foreground rounded-3xl p-6 sm:p-8 lg:p-10 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto shadow-modern-xl">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl sm:text-2xl font-bricolage font-bold text-foreground">
              Room Created Successfully! 🎉
            </h2>
            <button
              onClick={handleCloseLinks}
              className="text-foreground hover:text-primary-hover transition-colors text-2xl font-bold"
            >
              ×
            </button>
          </div>

          <div className="space-y-8">
            <p className="text-foreground font-sf-pro text-sm font-semibold">
              Share these links with participants and listeners:
            </p>

            {/* Participant Link */}
            <div>
              <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
                Participant Link{" "}
                <span className="text-text-secondary text-xs font-semibold">
                  (Full access with video & audio)
                </span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={participantLink}
                  readOnly
                  className="flex-1 px-4 py-2 border-2 border-foreground rounded-lg bg-surface text-sm font-sf-pro text-foreground focus:outline-none focus:ring-2 focus:ring-foreground font-semibold"
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                />
                <button
                  onClick={() =>
                    copyToClipboard(participantLink, "Participant")
                  }
                  className="px-4 py-2 bg-foreground text-background rounded-lg hover:bg-primary-hover transition-colors font-sf-pro text-sm font-bold whitespace-nowrap shadow-modern-md"
                >
                  Copy
                </button>
              </div>
            </div>

            {/* Listener Link */}
            <div>
              <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
                Listener Link{" "}
                <span className="text-text-secondary text-xs font-semibold">
                  (View & listen only)
                </span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={listenerLink}
                  readOnly
                  className="flex-1 px-4 py-2 border-2 border-foreground rounded-lg bg-surface text-sm font-sf-pro text-foreground focus:outline-none focus:ring-2 focus:ring-foreground font-semibold"
                  onClick={(e) => (e.target as HTMLInputElement).select()}
                />
                <button
                  onClick={() => copyToClipboard(listenerLink, "Listener")}
                  className="px-4 py-2 bg-foreground text-background rounded-lg hover:bg-primary-hover transition-colors font-sf-pro text-sm font-bold whitespace-nowrap shadow-modern-md"
                >
                  Copy
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-4 border-t-2 border-foreground">
              <Button
                type="button"
                variant="primary"
                onClick={handleCloseLinks}
              >
                Done
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose}>
      <div className="bg-card-bg border-2 border-foreground rounded-3xl p-6 sm:p-8 lg:p-10 w-full max-w-6xl mx-4 max-h-[90vh] overflow-y-auto shadow-modern-xl">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bricolage font-bold text-foreground">
            Create New Session
          </h2>
          <button
            onClick={handleClose}
            className="text-foreground hover:text-primary-hover transition-colors text-2xl font-bold"
            disabled={isSubmitting}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Session Name */}
          <div>
            <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
              Session Name <span className="text-red-400">*</span>
            </label>
            <InputField
              type="text"
              name="session_name"
              placeholder="Enter session name"
              value={formData.session_name}
              onChange={(e) => handleSessionNameChange(e.target.value)}
              icon={<UserIcon />}
            />
            {errors.session_name && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.session_name}
              </p>
            )}
          </div>
          {/* Agent Selection */}
          <div>
            <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
              Agent <span className="text-red-400">*</span>
            </label>
            <SelectField
              placeholder={
                loadingAgents ? "Loading agents..." : "Select agent"
              }
              disabled={loadingAgents}
              name="agent_id"
              value={formData.agent_id}
              onChange={(e) => handleAgentIdChange(e.target.value)}
              options={agents.map((agent) => ({
                value: agent.agent_id,
                label: agent.agent_name,
              }))}
              icon={<UserIcon />}
            />
            {errors.agent_id && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.agent_id}
              </p>
            )}
          </div>

          {/* Listener User ID */}
          <div>
            <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
              Listener User ID <span className="text-red-400">*</span>
            </label>
            <SelectField
              placeholder={
                loadingUsers ? "Loading listeners..." : "Select listener"
              }
              disabled={loadingUsers}
              name="listener_userId"
              value={formData.listener_userId}
              onChange={(e) => handleListenerUserIdChange(e.target.value)}
              options={listenerUsers.map((user) => ({
                value: user.userId,
                label: user.userId,
              }))}
              icon={<UserIcon />}
            />
            {errors.listener_userId && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.listener_userId}
              </p>
            )}
          </div>

          {/* Participant User ID */}
          <div>
            <label className="block text-sm font-sf-pro font-bold text-foreground mb-2">
              Participant User ID <span className="text-red-400">*</span>
            </label>
            <SelectField
              placeholder={
                loadingUsers ? "Loading participants..." : "Select participant"
              }
              disabled={loadingUsers}
              name="participant_userId"
              value={formData.participant_userId}
              onChange={(e) => handleParticipantUserIdChange(e.target.value)}
              options={participantUsers.map((user) => ({
                value: user.userId,
                label: user.userId,
              }))}
              icon={<UserIcon />}
            />
            {errors.participant_userId && (
              <p className="mt-1 text-sm text-red-400 font-sf-pro font-semibold">
                {errors.participant_userId}
              </p>
            )}
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="p-3 bg-red-950/50 border-2 border-red-400 rounded-lg">
              <p className="text-sm text-red-400 font-sf-pro font-semibold">
                {errors.general}
              </p>
            </div>
          )}

          {/* Form Actions */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t-2 border-foreground">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              loading={isSubmitting}
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              Create Session
            </Button>
          </div>
        </form>
      </div>
    </Modal>
  );
}
