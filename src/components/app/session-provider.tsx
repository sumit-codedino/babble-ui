'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { RoomContext } from '@livekit/components-react';
import { APP_CONFIG_DEFAULTS, type AppConfig } from '@/app-config';
import { useRoom } from '@/hooks/useRoom';
import { generateRoomName } from '@/lib/room-name-generator';

const SessionContext = createContext<{
  appConfig: AppConfig;
  isSessionActive: boolean;
  startSession: (roomName?: string, isObserver?: boolean) => void;
  endSession: () => void;
  createRoom: () => string;
  joinRoom: (roomName: string, isObserver?: boolean) => void;
  joinCreatedRoom: () => void;
  currentRoomName: string | null;
  shareableLink: string | null;
  isObserver: boolean;
}>({
  appConfig: APP_CONFIG_DEFAULTS,
  isSessionActive: false,
  startSession: () => {},
  endSession: () => {},
  createRoom: () => '',
  joinRoom: () => {},
  joinCreatedRoom: () => {},
  currentRoomName: null,
  shareableLink: null,
  isObserver: false,
});

interface SessionProviderProps {
  appConfig: AppConfig;
  children: React.ReactNode;
}

export const SessionProvider = ({ appConfig, children }: SessionProviderProps) => {
  const { room, isSessionActive, startSession, endSession } = useRoom(appConfig);
  const [currentRoomName, setCurrentRoomName] = useState<string | null>(null);
  const [shareableLink, setShareableLink] = useState<string | null>(null);
  const [isObserver, setIsObserver] = useState(false);

  const createRoom = useCallback(() => {
    const roomName = generateRoomName();
    setCurrentRoomName(roomName);
    setIsObserver(true); // Room creator always joins as observer
    const link = `${window.location.origin}${window.location.pathname}?room=${roomName}`;
    setShareableLink(link);
    // Don't automatically join - let user decide when to join
    return roomName;
  }, []);

  const joinRoom = useCallback(
    (roomName: string, isObserverMode?: boolean) => {
      setCurrentRoomName(roomName);
      setIsObserver(isObserverMode || false);
      setShareableLink(null);
      startSession(roomName, isObserverMode);
    },
    [startSession]
  );

  const joinCreatedRoom = useCallback(() => {
    if (currentRoomName) {
      setIsObserver(true);
      startSession(currentRoomName, true);
    }
  }, [currentRoomName, startSession]);

  const contextValue = useMemo(
    () => ({
      appConfig,
      isSessionActive,
      startSession,
      endSession,
      createRoom,
      joinRoom,
      joinCreatedRoom,
      currentRoomName,
      shareableLink,
      isObserver,
    }),
    [
      appConfig,
      isSessionActive,
      startSession,
      endSession,
      createRoom,
      joinRoom,
      joinCreatedRoom,
      currentRoomName,
      shareableLink,
      isObserver,
    ]
  );

  return (
    <RoomContext.Provider value={room}>
      <SessionContext.Provider value={contextValue}>{children}</SessionContext.Provider>
    </RoomContext.Provider>
  );
};

export function useSession() {
  return useContext(SessionContext);
}
