"use client";

import * as React from "react";
import { useWallet, type WalletInfo } from "@/hooks/use-wallet";
import {
  Credenza,
  CredenzaTrigger,
  CredenzaContent,
  CredenzaHeader,
  CredenzaTitle,
  CredenzaDescription,
  CredenzaBody,
  CredenzaFooter,
  CredenzaClose,
} from "@/components/ui/radix/credenza";
import { WalletButton } from "./wallet-button";
import { Button } from "@/components/ui/radix/button";
import { cn } from "@/lib/utils";

export interface WalletConnectProps {
  className?: string;
  connectLabel?: string;
  modalTitle?: string;
  modalDescription?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onWalletSelect?: (wallet: WalletInfo) => void;
  onConnect?: (publicKey: string) => void;
  onDisconnect?: () => void;
}

interface WalletItemProps {
  wallet: WalletInfo;
  onSelect: (wallet: WalletInfo) => void;
  isConnecting: boolean;
  isSelected: boolean;
}

function WalletItem({
  wallet,
  onSelect,
  isConnecting,
  isSelected,
}: WalletItemProps): React.JSX.Element {
  return (
    <button
      type="button"
      onClick={() => onSelect(wallet)}
      disabled={isConnecting}
      className={cn(
        "group relative flex w-full items-center gap-4 rounded-xl p-4 text-left",
        "border border-border/50 bg-background/50",
        "transition-all duration-200 ease-out",
        "hover:bg-accent/50 hover:border-accent-foreground/20 hover:shadow-sm",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:pointer-events-none disabled:opacity-50",
        isSelected && "border-primary bg-primary/5 shadow-sm",
      )}
    >
      {/* Wallet Icon */}
      <div
        className={cn(
          "relative flex h-12 w-12 shrink-0 items-center justify-center",
          "rounded-xl bg-muted/50",
          "ring-1 ring-border/50",
          "transition-transform duration-200 group-hover:scale-105",
        )}
      >
        {wallet.icon ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={wallet.icon}
            alt={`${wallet.name} icon`}
            width={28}
            height={28}
            className="rounded-lg"
          />
        ) : (
          <span className="text-lg font-semibold text-muted-foreground">
            {wallet.name[0]}
          </span>
        )}
      </div>

      {/* Wallet Info */}
      <div className="flex flex-1 flex-col gap-0.5">
        <span className="font-medium text-foreground">{wallet.name}</span>
        <span className="text-xs text-muted-foreground">
          {wallet.installed ? (
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Detected
            </span>
          ) : (
            "Not installed"
          )}
        </span>
      </div>

      {/* Loading / Arrow */}
      <div className="flex h-8 w-8 items-center justify-center">
        {isConnecting && isSelected ? (
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        ) : (
          <svg
            className="h-5 w-5 text-muted-foreground/50 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-foreground"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 5l7 7-7 7"
            />
          </svg>
        )}
      </div>
    </button>
  );
}

export function WalletConnect({
  className,
  connectLabel = "Connect Wallet",
  modalTitle = "Connect Wallet",
  modalDescription = "Choose a wallet to connect to this application.",
  open: controlledOpen,
  onOpenChange: controlledOnOpenChange,
  onWalletSelect,
  onConnect,
  onDisconnect,
}: WalletConnectProps): React.JSX.Element {
  const [internalOpen, setInternalOpen] = React.useState(false);
  const [selectedWalletId, setSelectedWalletId] = React.useState<string | null>(
    null,
  );

  const { wallets, connected, connecting, publicKey, connect, disconnect } =
    useWallet();

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = isControlled
    ? controlledOnOpenChange ?? (() => {})
    : setInternalOpen;

  // Close modal and notify on successful connection
  React.useEffect(() => {
    if (connected && publicKey) {
      setOpen(false);
      setSelectedWalletId(null);
      onConnect?.(publicKey);
    }
  }, [connected, publicKey, setOpen, onConnect]);

  const handleWalletSelect = React.useCallback(
    async (wallet: WalletInfo) => {
      setSelectedWalletId(wallet.id);
      onWalletSelect?.(wallet);
      await connect(wallet.id);
    },
    [connect, onWalletSelect],
  );

  const handleDisconnect = React.useCallback(() => {
    void disconnect();
    onDisconnect?.();
  }, [disconnect, onDisconnect]);

  // Show connected state
  if (connected && publicKey) {
    return <WalletButton className={className} onClick={handleDisconnect} />;
  }

  return (
    <Credenza open={open} onOpenChange={setOpen}>
      <CredenzaTrigger asChild>
        <WalletButton className={className} connectLabel={connectLabel} />
      </CredenzaTrigger>

      <CredenzaContent>
        <CredenzaHeader>
          <CredenzaTitle>{modalTitle}</CredenzaTitle>
          <CredenzaDescription>{modalDescription}</CredenzaDescription>
        </CredenzaHeader>

        <CredenzaBody>
          {wallets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/50">
                <svg
                  className="h-8 w-8 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12a2.25 2.25 0 00-2.25-2.25H15a3 3 0 11-6 0H5.25A2.25 2.25 0 003 12m18 0v6a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 18v-6m18 0V9M3 12V9m18 0a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 9m18 0V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v3"
                  />
                </svg>
              </div>
              <p className="text-sm font-medium text-foreground">
                No wallets found
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Install a Solana wallet extension to continue
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {wallets.map((wallet) => (
                <WalletItem
                  key={wallet.id}
                  wallet={wallet}
                  onSelect={handleWalletSelect}
                  isConnecting={connecting}
                  isSelected={selectedWalletId === wallet.id}
                />
              ))}
            </div>
          )}
        </CredenzaBody>

        <CredenzaFooter>
          <CredenzaClose asChild>
            <Button variant="outline" className="w-full sm:w-auto">
              Cancel
            </Button>
          </CredenzaClose>
        </CredenzaFooter>
      </CredenzaContent>
    </Credenza>
  );
}

export { WalletButton } from "./wallet-button";
