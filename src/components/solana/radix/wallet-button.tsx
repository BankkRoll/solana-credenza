"use client";

import * as React from "react";
import { useWallet } from "@/hooks/use-wallet";
import { Button } from "@/components/ui/radix/button";
import { cn } from "@/lib/utils";

export interface WalletButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  connectLabel?: string;
  showFullKey?: boolean;
  renderConnected?: (publicKey: string) => React.ReactNode;
}

function truncateKey(
  key: string,
  startChars: number = 4,
  endChars: number = 4,
): string {
  if (key.length <= startChars + endChars) return key;
  return `${key.slice(0, startChars)}...${key.slice(-endChars)}`;
}

export function WalletButton({
  className,
  connectLabel = "Connect Wallet",
  showFullKey = false,
  renderConnected,
  onClick,
  ...props
}: WalletButtonProps): React.JSX.Element {
  const { connected, connecting, publicKey, disconnect } = useWallet();

  const displayKey = React.useMemo(() => {
    if (!publicKey) return null;
    return showFullKey ? publicKey : truncateKey(publicKey);
  }, [publicKey, showFullKey]);

  const handleClick = React.useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      if (connected) {
        void disconnect();
      }
      onClick?.(event);
    },
    [connected, disconnect, onClick],
  );

  // Connecting state
  if (connecting) {
    return (
      <Button
        className={cn("min-w-[160px] gap-2", "bg-primary/90", className)}
        disabled
        {...props}
      >
        <svg className="h-4 w-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
        <span>Connecting...</span>
      </Button>
    );
  }

  // Connected state
  if (connected && publicKey) {
    if (renderConnected) {
      return <>{renderConnected(publicKey)}</>;
    }

    return (
      <Button
        className={cn(
          "min-w-[160px] gap-2",
          "font-mono text-sm",
          "border-green-500/20 bg-green-500/10 text-green-600 dark:text-green-400",
          "hover:bg-green-500/20 hover:border-green-500/30",
          className,
        )}
        onClick={handleClick}
        variant="outline"
        {...props}
      >
        <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
        {displayKey}
      </Button>
    );
  }

  // Disconnected state
  return (
    <Button
      className={cn("min-w-[160px] gap-2", "shadow-sm", className)}
      onClick={onClick}
      {...props}
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
        />
      </svg>
      {connectLabel}
    </Button>
  );
}
