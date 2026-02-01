import { useState } from 'react';
import { Button } from '@/components/livekit/button';

function WelcomeImage() {
  return (
    <svg
      width="64"
      height="64"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-fg0 mb-4 size-16"
    >
      <path
        d="M15 24V40C15 40.7957 14.6839 41.5587 14.1213 42.1213C13.5587 42.6839 12.7956 43 12 43C11.2044 43 10.4413 42.6839 9.87868 42.1213C9.31607 41.5587 9 40.7957 9 40V24C9 23.2044 9.31607 22.4413 9.87868 21.8787C10.4413 21.3161 11.2044 21 12 21C12.7956 21 13.5587 21.3161 14.1213 21.8787C14.6839 22.4413 15 23.2044 15 24ZM22 5C21.2044 5 20.4413 5.31607 19.8787 5.87868C19.3161 6.44129 19 7.20435 19 8V56C19 56.7957 19.3161 57.5587 19.8787 58.1213C20.4413 58.6839 21.2044 59 22 59C22.7956 59 23.5587 58.6839 24.1213 58.1213C24.6839 57.5587 25 56.7957 25 56V8C25 7.20435 24.6839 6.44129 24.1213 5.87868C23.5587 5.31607 22.7956 5 22 5ZM32 13C31.2044 13 30.4413 13.3161 29.8787 13.8787C29.3161 14.4413 29 15.2044 29 16V48C29 48.7957 29.3161 49.5587 29.8787 50.1213C30.4413 50.6839 31.2044 51 32 51C32.7956 51 33.5587 50.6839 34.1213 50.1213C34.6839 49.5587 35 48.7957 35 48V16C35 15.2044 34.6839 14.4413 34.1213 13.8787C33.5587 13.3161 32.7956 13 32 13ZM42 21C41.2043 21 40.4413 21.3161 39.8787 21.8787C39.3161 22.4413 39 23.2044 39 24V40C39 40.7957 39.3161 41.5587 39.8787 42.1213C40.4413 42.6839 41.2043 43 42 43C42.7957 43 43.5587 42.6839 44.1213 42.1213C44.6839 41.5587 45 40.7957 45 40V24C45 23.2044 44.6839 22.4413 44.1213 21.8787C43.5587 21.3161 42.7957 21 42 21ZM52 17C51.2043 17 50.4413 17.3161 49.8787 17.8787C49.3161 18.4413 49 19.2044 49 20V44C49 44.7957 49.3161 45.5587 49.8787 46.1213C50.4413 46.6839 51.2043 47 52 47C52.7957 47 53.5587 46.6839 54.1213 46.1213C54.6839 45.5587 55 44.7957 55 44V20C55 19.2044 54.6839 18.4413 54.1213 17.8787C53.5587 17.3161 52.7957 17 52 17Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface WelcomeViewProps {
  onCreateRoom: () => void;
  onJoinRoom: (roomName: string, isObserver?: boolean) => void;
  onJoinCreatedRoom: () => void;
  shareableLink: string | null;
  currentRoomName: string | null;
}

export const WelcomeView = ({
  onCreateRoom,
  onJoinRoom,
  onJoinCreatedRoom,
  shareableLink,
  currentRoomName,
  ref,
}: React.ComponentProps<'div'> & WelcomeViewProps) => {
  const [roomNameInput, setRoomNameInput] = useState('');
  const [showJoinInput, setShowJoinInput] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [isObserver, setIsObserver] = useState(false);

  const handleJoinRoom = () => {
    if (roomNameInput.trim()) {
      onJoinRoom(roomNameInput.trim(), isObserver);
    }
  };

  const copyToClipboard = async () => {
    if (shareableLink) {
      try {
        await navigator.clipboard.writeText(shareableLink);
        setLinkCopied(true);
        setTimeout(() => setLinkCopied(false), 2000);
      } catch (err) {
        console.error('Failed to copy link:', err);
      }
    }
  };

  return (
    <div ref={ref} className="flex min-h-screen flex-col items-center justify-center">
      <section className="bg-background flex flex-col items-center justify-center px-4 text-center">
        <WelcomeImage />

        <p className="text-foreground max-w-prose pt-1 leading-6 font-medium">
          Chat live with your voice AI agent
        </p>

        {!shareableLink ? (
          <div className="mt-6 flex w-full max-w-md flex-col gap-4">
            <Button variant="primary" size="lg" onClick={onCreateRoom} className="w-full font-mono">
              Create Room
            </Button>

            {!showJoinInput ? (
              <Button
                variant="secondary"
                size="lg"
                onClick={() => setShowJoinInput(true)}
                className="w-full font-mono"
              >
                Join Room
              </Button>
            ) : (
              <div className="flex flex-col gap-2">
                <input
                  type="text"
                  value={roomNameInput}
                  onChange={(e) => setRoomNameInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleJoinRoom();
                    }
                  }}
                  placeholder="Enter room name"
                  className="border-border bg-background text-foreground focus:ring-accent rounded-md border px-4 py-2 focus:ring-2 focus:outline-none"
                />
                <label className="flex cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={isObserver}
                    onChange={(e) => setIsObserver(e.target.checked)}
                    className="border-border rounded"
                  />
                  <span className="text-foreground text-sm">
                    Join as observer (text only, no mic/video)
                  </span>
                </label>
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={handleJoinRoom}
                    className="flex-1 font-mono"
                    disabled={!roomNameInput.trim()}
                  >
                    Join
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => {
                      setShowJoinInput(false);
                      setRoomNameInput('');
                      setIsObserver(false);
                    }}
                    className="flex-1 font-mono"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="mt-6 flex w-full max-w-md flex-col gap-4">
            <div className="bg-muted space-y-3 rounded-md p-4">
              <div>
                <p className="text-muted-foreground mb-1 text-sm font-medium">Room Name:</p>
                <p className="text-foreground font-mono text-sm break-all">{currentRoomName}</p>
              </div>
              <div>
                <p className="text-muted-foreground mb-2 text-sm font-medium">Share this link:</p>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={shareableLink}
                    readOnly
                    className="border-border bg-background text-foreground flex-1 rounded-md border px-3 py-2 text-sm"
                  />
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={copyToClipboard}
                    className="font-mono whitespace-nowrap"
                  >
                    {linkCopied ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-muted-foreground mb-4 text-sm">
                Share the link above for others to join. You can join as an observer to watch the
                conversation.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={onJoinCreatedRoom}
              className="w-full font-mono"
            >
              Join as Observer
            </Button>
          </div>
        )}
      </section>

      <div className="fixed bottom-5 left-0 flex w-full items-center justify-center">
        <p className="text-muted-foreground max-w-prose pt-1 text-xs leading-5 font-normal text-pretty md:text-sm">
          Need help getting set up? Check out the{' '}
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://docs.livekit.io/agents/start/voice-ai/"
            className="underline"
          >
            Voice AI quickstart
          </a>
          .
        </p>
      </div>
    </div>
  );
};
